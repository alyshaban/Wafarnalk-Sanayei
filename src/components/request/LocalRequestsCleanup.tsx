"use client";

import { useEffect } from "react";
import { loadLocalRequests } from "@/features/requests/local-history";

export function LocalRequestsCleanup() {
  useEffect(() => {
    loadLocalRequests();
  }, []);

  return null;
}
