"use client";

import { AboutContent } from "@/common/components/about/components/AboutContent";
import { BackLink } from "@/common/components/about/components/BackLink";
import { Footer } from "@/common/components/footer/components/Footer";
import { Header } from "@/common/components/header/components/Header";

export default function AboutPage() {
  return (
    <>
      <Header>
        <BackLink />
      </Header>
      <AboutContent />
      <Footer />
    </>
  );
}
