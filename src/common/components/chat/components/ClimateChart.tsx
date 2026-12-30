import { useState } from "react";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import {
  CHART_AXIS_WIDTH,
  CHART_MARGIN,
  CHART_MONTH_GAP,
  CHART_TICK_SIZE,
  MONTH_LABEL_INTERVAL,
} from "../constants";
import {
  chartAreaStyle,
  chartAverageKeyStyle,
  chartAverageLineStyle,
  chartAverageNoteStyle,
  chartBarStyle,
  chartDetailsStyle,
  chartFigureStyle,
  chartGridStyle,
  chartHeaderStyle,
  chartTitleStyle,
  chartZeroLineStyle,
} from "../styles";
import type { Chart } from "../types";

import { YearSelect } from "./YearSelect";

export function ClimateChart({ chart }: { chart: Chart }) {
  const { title, yearLabel, averageLabel, years } = chart;
  const latestYear = years[years.length - 1];
  const [chosenYear, setChosenYear] = useState(latestYear.year);
  const { annualText, description, points } =
    years.find(({ year }) => year === chosenYear) ?? latestYear;

  return (
    <figure className={chartFigureStyle}>
      <figcaption>
        <div className={chartHeaderStyle}>
          <p className={chartTitleStyle}>{title}</p>
          <YearSelect
            label={yearLabel}
            years={years.map(({ year }) => year)}
            chosenYear={chosenYear}
            chooseYear={setChosenYear}
          />
        </div>
        <p className={chartDetailsStyle}>{annualText}</p>
        <p className={chartAverageNoteStyle}>
          <span className={chartAverageKeyStyle} />
          {averageLabel}
        </p>
      </figcaption>
      <div className={chartAreaStyle} role="img" aria-label={description}>
        <ResponsiveContainer>
          <ComposedChart
            data={points}
            margin={CHART_MARGIN}
            barCategoryGap={CHART_MONTH_GAP}
            accessibilityLayer={false}
          >
            <CartesianGrid vertical={false} className={chartGridStyle} />
            <XAxis
              dataKey="month"
              interval={MONTH_LABEL_INTERVAL}
              tick={{ fontSize: CHART_TICK_SIZE }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              width={CHART_AXIS_WIDTH}
              tick={{ fontSize: CHART_TICK_SIZE }}
              tickLine={false}
              axisLine={false}
            />
            <Bar
              dataKey="value"
              className={chartBarStyle}
              fill="currentColor"
              isAnimationActive={false}
            />
            <ReferenceLine y={0} className={chartZeroLineStyle} />
            <Line
              dataKey="average"
              className={chartAverageLineStyle}
              stroke="currentColor"
              strokeWidth={1.5}
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
