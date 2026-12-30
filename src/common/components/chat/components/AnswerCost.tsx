import {
  costContainerStyle,
  costDetailsStyle,
  costPriceStyle,
  costRowStyle,
  costTitleStyle,
  costTotalStyle,
} from "../styles";
import type { CostSummary } from "../types";

export function AnswerCost({ costSummary }: { costSummary: CostSummary }) {
  const { title, totalLabel, total, note, steps } = costSummary;

  return (
    <div className={costContainerStyle}>
      <p className={costTitleStyle}>{title}</p>
      {steps.map(({ name, details, price }) => (
        <div key={name} className={costRowStyle}>
          <div>
            <p>{name}</p>
            <p className={costDetailsStyle}>{details}</p>
          </div>
          <p className={costPriceStyle}>{price}</p>
        </div>
      ))}
      <div className={`${costRowStyle} ${costTotalStyle}`}>
        <p>{totalLabel}</p>
        <p className={costPriceStyle}>{total}</p>
      </div>
      <p className={costDetailsStyle}>{note}</p>
    </div>
  );
}
