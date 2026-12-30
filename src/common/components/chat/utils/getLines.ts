/** The lines of a reply as they arrive. A piece from the network can end in the middle of a line. */
export async function* getLines(body: ReadableStream<BufferSource>) {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader();
  let unfinishedLine = "";

  while (true) {
    const { done, value } = await reader.read();

    if (done) {
      return;
    }

    const lines = (unfinishedLine + value).split("\n");
    unfinishedLine = lines.pop() ?? "";

    yield* lines;
  }
}
