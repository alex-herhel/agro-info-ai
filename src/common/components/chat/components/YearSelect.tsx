import { yearSelectStyle } from "../styles";

type YearSelectProps = {
  label: string;
  years: number[];
  chosenYear: number;
  chooseYear: (year: number) => void;
};

/** The newest year is the first in the list. */
export function YearSelect({ label, years, chosenYear, chooseYear }: YearSelectProps) {
  return (
    <select
      className={yearSelectStyle}
      aria-label={label}
      value={chosenYear}
      onChange={(event) => chooseYear(Number(event.target.value))}
    >
      {years.toReversed().map((year) => (
        <option key={year} value={year}>
          {year}
        </option>
      ))}
    </select>
  );
}
