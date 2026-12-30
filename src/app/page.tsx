"use client";

import { useEffect, useState } from "react";

import { ChatPanel } from "@/common/components/chat/components/ChatPanel";
import { Footer } from "@/common/components/footer/components/Footer";
import { Header } from "@/common/components/header/components/Header";
import { MapView } from "@/common/components/map/components/MapView";
import { Toolbar } from "@/common/components/map/components/Toolbar";
import { useAgroMap } from "@/common/components/map/hooks/useAgroMap";
import { TourButton } from "@/common/components/tour/components/TourButton";
import { TourLayer } from "@/common/components/tour/components/TourLayer";
import { useTour } from "@/common/components/tour/hooks/useTour";

import {
  pageContentStyle,
  pageMainStyle,
  pageUnderChatStyle,
  pageWorkAreaStyle,
} from "./styles";

export default function HomePage() {
  const agroMap = useAgroMap();
  const tour = useTour();
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  const isTourOpen = tour.stepIndex !== null;

  // The tour points at parts of the page that a full page chat would cover.
  useEffect(() => {
    if (isTourOpen) {
      setIsChatExpanded(false);
    }
  }, [isTourOpen]);

  function toggleChatExpanded() {
    setIsChatExpanded((isExpanded) => !isExpanded);
  }

  return (
    <>
      <Header>
        <TourButton tour={tour} />
      </Header>
      <div className={pageWorkAreaStyle}>
        <div className={pageContentStyle} inert={tour.stepIndex !== null}>
          <div className={pageUnderChatStyle} inert={isChatExpanded}>
            <Toolbar agroMap={agroMap} />
          </div>
          <main className={pageMainStyle}>
            <div className={pageUnderChatStyle} inert={isChatExpanded}>
              <MapView agroMap={agroMap} />
            </div>
            <ChatPanel
              isMapReady={agroMap.isReady}
              plot={agroMap.plot}
              showCoordinates={agroMap.showCoordinates}
              isExpanded={isChatExpanded}
              toggleExpanded={toggleChatExpanded}
            />
          </main>
        </div>
        {tour.stepIndex !== null && <TourLayer tour={tour} stepIndex={tour.stepIndex} />}
      </div>
      <Footer />
    </>
  );
}
