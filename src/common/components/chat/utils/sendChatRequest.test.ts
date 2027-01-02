import { afterEach, expect, test, vi } from "vitest";

import { sendChatRequest } from "./sendChatRequest";

const REQUEST = { message: "Will wheat grow here?", plot: null, language: "en" as const };
const RESULT = { type: "result", blocks: [], is_counted: true };
const RESULT_LINE = `${JSON.stringify(RESULT)}\n`;

/** Takes the place of the server: the reply arrives in exactly these pieces. */
function setServerReply(pieces: string[]) {
  const body = new ReadableStream({
    start(controller) {
      pieces.forEach((piece) => controller.enqueue(new TextEncoder().encode(piece)));
      controller.close();
    },
  });

  vi.stubGlobal("fetch", async () => new Response(body));
}

function askServer(showAnswer = (_answer: string) => {}) {
  return sendChatRequest(REQUEST, { showStage: () => {}, showAnswer });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("lines split between pieces of the stream are put together", async () => {
  const answers: string[] = [];
  setServerReply([
    '{"type":"delta","text":"It su',
    'its "}\n{"type":"delta","text":"wheat."}\n{"type":"res',
    RESULT_LINE.slice('{"type":"res'.length),
  ]);

  const result = await askServer((answer) => answers.push(answer));

  expect(answers).toEqual(["It suits ", "It suits wheat."]);
  expect(result).toEqual(RESULT);
});

test("a last line without its end means that the reply broke off", async () => {
  setServerReply([RESULT_LINE.trimEnd()]);

  await expect(askServer()).rejects.toThrow("no result");
});

test("a line that is not JSON fails the reply", async () => {
  setServerReply(["<html>\n", RESULT_LINE]);

  await expect(askServer()).rejects.toThrow(SyntaxError);
});
