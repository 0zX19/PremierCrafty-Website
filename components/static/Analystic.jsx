import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { WebVitals } from "../NextAnalystic";

export default function Analystics() {
  return (
    <>
      <WebVitals />
      <SpeedInsights />
      <Analytics debug />
    </>
  );
}
