import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";

import "maplibre-gl/dist/maplibre-gl.css";
import "@/common/styles/index.css";
import { LANGUAGE_COOKIE } from "@/common/constants";
import { LanguageProvider } from "@/common/contexts/LanguageContext";
import { getLanguage } from "@/common/utils/getLanguage";

export const metadata: Metadata = { title: "AgroInfo" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Reading the cookies also keeps the page from being prerendered: the CSP nonce is new for every request.
  const cookieStore = await cookies();
  const language = getLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value);

  return (
    <html lang={language}>
      <body>
        <LanguageProvider initialLanguage={language}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
