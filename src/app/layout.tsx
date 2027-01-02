import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";

import "maplibre-gl/dist/maplibre-gl.css";
import "@/common/styles/index.css";
import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE, LANGUAGES } from "@/common/constants";
import { LanguageProvider } from "@/common/contexts/LanguageContext";

export const metadata: Metadata = { title: "AgroInfo" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Reading the cookies also keeps the page from being prerendered: the CSP nonce is new for every request.
  const cookieStore = await cookies();
  const savedLanguage = cookieStore.get(LANGUAGE_COOKIE)?.value;
  // The cookie can hold anything, so only the known codes are accepted.
  const language = LANGUAGES.find((code) => code === savedLanguage) ?? DEFAULT_LANGUAGE;

  return (
    <html lang={language}>
      <body>
        <LanguageProvider initialLanguage={language}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
