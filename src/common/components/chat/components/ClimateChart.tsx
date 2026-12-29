import { Bar, BarChart, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";

import {
  CHART_AXIS_WIDTH,
  CHART_MARGIN,
  CHART_TICK_SIZE,
  SKIPPED_MONTH_LABELS,
} from "../constants";
import {
  chartAreaStyle,
  chartBarStyles,
  chartDetailsStyle,
  chartFigureStyle,
  chartTitleStyle,
  chartZeroLineStyle,
} from "../styles";
import type { Chart } from "../types";

export function ClimateChart({ chart }: { chart: Chart }) {
  const { metric, title, years, annual, description, points } = chart;

  return (
    <figure className={chartFigureStyle}>
      <figcaption>
        <p className={chartTitleStyle}>{title}</p>
        <p className={chartDetailsStyle}>{years}</p>
        <p className={chartDetailsStyle}>{annual}</p>
      </figcaption>
      <div className={chartAreaStyle} role="img" aria-label={description}>
        <ResponsiveContainer>
          <BarChart data={points} margin={CHART_MARGIN} accessibilityLayer={false}>
            <XAxis
              dataKey="month"
              interval={SKIPPED_MONTH_LABELS}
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
            <Bar dataKey="value" className={chartBarStyles[metric]} isAnimationActive={false} />
            <ReferenceLine y={0} className={chartZeroLineStyle} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
