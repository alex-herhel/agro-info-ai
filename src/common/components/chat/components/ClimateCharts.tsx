import { OPEN_METEO } from "@/common/constants";

import { chartGroupStyle, chartSourceStyle } from "../styles";
import type { ChartGroup } from "../types";

import { ChatLink } from "./ChatLink";
import { ClimateChart } from "./ClimateChart";

export function ClimateCharts({ chartGroup }: { chartGroup: ChartGroup }) {
  return (
    <div className={chartGroupStyle}>
      {chartGroup.charts.map((chart) => (
        <ClimateChart key={chart.metric} chart={chart} />
      ))}
      <p className={chartSourceStyle}>
        {chartGroup.sourceLabel} <ChatLink {...OPEN_METEO} /> {chartGroup.source}
      </p>
    </div>
  );
}
