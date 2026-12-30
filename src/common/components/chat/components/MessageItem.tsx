import { memo } from "react";

import {
  answerNoteStyle,
  authorStyles,
  messageItemStyle,
  messageLabelStyle,
  messagePlaceStyles,
} from "../styles";
import type { Message } from "../types";

import { AnswerCost } from "./AnswerCost";
import { ClimateCharts } from "./ClimateCharts";

/** `memo`: while a new answer grows, the older messages and their charts are not drawn again. */
export const MessageItem = memo(function MessageItem({ message }: { message: Message }) {
  const place = message.chartGroup ? "charts" : message.author;

  return (
    <div
      className={`${messageItemStyle} ${messagePlaceStyles[place]} ${authorStyles[message.author]}`}
    >
      {message.label && <p className={messageLabelStyle}>{message.label}</p>}
      {message.text && <p>{message.text}</p>}
      {message.answer && (
        <div>
          <p>{message.answer.text}</p>
          {message.answer.note && <p className={answerNoteStyle}>{message.answer.note}</p>}
        </div>
      )}
      {message.chartGroup && <ClimateCharts chartGroup={message.chartGroup} />}
      {message.costSummary && <AnswerCost costSummary={message.costSummary} />}
    </div>
  );
});
