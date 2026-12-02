import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import { RevealObserver } from "@/components/reveal-observer";
import { BasketProvider } from "@/lib/basket";
import { PreferencesProvider, Analytics } from "@/components/preferences";
import { site } from "@/lib/site";
import { isIndexableSite } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MB International Traders | Wholesale Appliance Components",
    template: "%s | MB International Traders",
  },
  description:
    "Appliance components from Gujranwala, Pakistan. Pumps, motors, bearings, timers and heating parts for manufacturers and wholesale buyers. Request a quotation.",
  robots: isIndexableSite
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
    : { index: false, follow: false },
  icons: {
    icon: { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
};
export const viewport: Viewport = { themeColor: "#f5f5f5" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content when JavaScript is running to show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Browsers abort a page view transition when the viewport resizes mid-animation (mobile address bar);
            React leaves that rejection unhandled. The navigation itself completes, so only that exact error is silenced. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "addEventListener('unhandledrejection',function(e){var r=e.reason;if(r&&r.name==='InvalidStateError'&&/Transition was aborted/.test(r.message))e.preventDefault()})",
          }}
        />
      </head>
      <body>
        <BasketProvider>
          <PreferencesProvider>
            {children}
            <Suspense fallback={null}>
              <RevealObserver />
              <Analytics />
            </Suspense>
          </PreferencesProvider>
        </BasketProvider>
      </body>
    </html>
  );
}
