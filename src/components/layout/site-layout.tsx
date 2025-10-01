import { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { AnalyticsScripts } from "@/components/analytics/analytics-scripts";

const facebookPixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-emerald-50/20">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <AssistantWidget />
      <AnalyticsScripts />
      {gtmId ? (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="gtm"
          />
        </noscript>
      ) : null}
      {facebookPixelId ? (
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://www.facebook.com/tr?id=${facebookPixelId}&ev=PageView&noscript=1`}
            alt=""
            height="1"
            width="1"
            style={{ display: "none" }}
          />
        </noscript>
      ) : null}
    </div>
  );
}
