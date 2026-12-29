import { chartGroupStyle, chartSourceStyle } from "../styles";
import type { ChartGroup } from "../types";

import { ClimateChart } from "./ClimateChart";

export function ClimateCharts({ chartGroup }: { chartGroup: ChartGroup }) {
  return (
    <div className={chartGroupStyle}>
      {chartGroup.charts.map((chart) => (
        <ClimateChart key={chart.metric} chart={chart} />
      ))}
      <p className={chartSourceStyle}>{chartGroup.source}</p>
    </div>
  );
}
