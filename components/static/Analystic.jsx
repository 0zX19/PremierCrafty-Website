import { SpeedInsights } from "@vercel/speed-insights/next";
import { WebVitals } from "../NextAnalystic";
import { Analytics } from "@vercel/analytics/react";

export default function Analystics() {
  return (
    <>
      <WebVitals />
      <SpeedInsights />
      <Analytics debug />
    </>
  );
}
