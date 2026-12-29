"use client";

import { ChatPanel } from "@/common/components/chat/components/ChatPanel";
import { Footer } from "@/common/components/footer/components/Footer";
import { Header } from "@/common/components/header/components/Header";
import { MapView } from "@/common/components/map/components/MapView";
import { Toolbar } from "@/common/components/map/components/Toolbar";
import { useAgroMap } from "@/common/components/map/hooks/useAgroMap";
import { getOblastName } from "@/common/components/map/utils/oblastOptions";
import { TourButton } from "@/common/components/tour/components/TourButton";
import { TourLayer } from "@/common/components/tour/components/TourLayer";
import { useTour } from "@/common/components/tour/hooks/useTour";

import { pageContentStyle, pageMainStyle, pageWorkAreaStyle } from "./styles";

export default function HomePage() {
  const agroMap = useAgroMap();
  const tour = useTour();

  return (
    <>
      <Header>
        <TourButton tour={tour} />
      </Header>
      <div className={pageWorkAreaStyle}>
        <div className={pageContentStyle} inert={tour.stepIndex !== null}>
          <Toolbar agroMap={agroMap} />
          <main className={pageMainStyle}>
            <MapView agroMap={agroMap} />
            <ChatPanel
              isMapReady={agroMap.isReady}
              selection={agroMap.selection}
              showCoordinates={agroMap.showCoordinates}
              getOblastName={getOblastName}
            />
          </main>
        </div>
        {tour.stepIndex !== null && <TourLayer tour={tour} stepIndex={tour.stepIndex} />}
      </div>
      <Footer />
    </>
  );
}
