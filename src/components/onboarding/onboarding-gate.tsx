"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useSettingsStore } from "@/features/setting/store/settings-store";
import { AlertCircle } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import OnboardingTour from "./onboarding-tour";

type TourKey = "dashboard" | "editor";

function getTourKeyForPathname(pathname: string): TourKey | null {
  if (
    pathname === "/dashboard" ||
    pathname === "/dashboard/transcribe" ||
    pathname === "/dashboard/manage"
  ) {
    return "dashboard";
  }
  if (pathname.startsWith("/dashboard/manage/") && pathname !== "/dashboard/manage") {
    return "editor";
  }
  return null;
}

export function OnboardingGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const {
    error,
    fetchSettings,
    getTourStatus,
    hasLoaded,
    isLoading,
  } = useSettingsStore();
  const [gateReady, setGateReady] = useState(false);
  const [gatePassed, setGatePassed] = useState(false);
  const continuedWithoutSettings = useRef(false);

  useEffect(() => {
    void fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    if (error) {
      continuedWithoutSettings.current = true;
      setGateReady(true);
      setGatePassed(true);
      return;
    }
    if (!hasLoaded) return;
    if (continuedWithoutSettings.current) return;
    const tourKey = getTourKeyForPathname(pathname);
    if (!tourKey) {
      setGateReady(true);
      setGatePassed(true);
      return;
    }
    const status = getTourStatus(tourKey);
    if (status === "completed" || status === "skipped") {
      setGateReady(true);
      setGatePassed(true);
    } else {
      setGateReady(true);
      setGatePassed(false);
    }
  }, [pathname, error, hasLoaded, getTourStatus]);

  if (!gateReady) {
    return (
      <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="animate-pulse text-muted-foreground">Loading…</span>
        </div>
      </div>
    );
  }

  if (gatePassed) {
    return (
      <>
        {error && (
          <div className="container mx-auto max-w-7xl px-4 pt-4">
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Saved settings unavailable</AlertTitle>
              <AlertDescription>
                <div className="flex flex-wrap items-center gap-3">
                  <p>{error}</p>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={isLoading}
                    onClick={() => void fetchSettings()}
                  >
                    {isLoading ? "Retrying..." : "Retry"}
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </div>
        )}
        {children}
      </>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-background">
      <OnboardingTour isMandatory onGatePassed={() => setGatePassed(true)} />
    </div>
  );
}