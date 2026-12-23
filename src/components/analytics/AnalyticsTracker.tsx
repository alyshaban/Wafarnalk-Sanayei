"use client";

import { useEffect } from "react";
import { trackAnalyticsEvent } from "@/features/analytics/client-tracker";

export function AnalyticsTracker() {
  useEffect(() => {
    void trackAnalyticsEvent("visit");
  }, []);

  return null;
}
