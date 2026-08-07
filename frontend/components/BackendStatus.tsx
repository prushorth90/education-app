"use client";

import { useEffect, useState } from "react";

import { getBackendHealth } from "@/lib/api";

type ConnectionState = "checking" | "connected" | "unavailable";

export function BackendStatus() {
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("checking");

  useEffect(() => {
    const controller = new AbortController();

    getBackendHealth(controller.signal)
      .then((health) => {
        setConnectionState(health.status === "UP" ? "connected" : "unavailable");
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setConnectionState("unavailable");
        }
      });

    return () => controller.abort();
  }, []);

  const labels: Record<ConnectionState, string> = {
    checking: "Checking backend",
    connected: "Backend connected",
    unavailable: "Backend unavailable",
  };

  return (
    <div className={`backend-status backend-status-${connectionState}`}>
      <span className="status-dot" aria-hidden="true" />
      {labels[connectionState]}
    </div>
  );
}