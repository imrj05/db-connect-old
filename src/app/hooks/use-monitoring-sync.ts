import { useEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { syncTauriMonitoringPreferences } from "@/lib/monitoring";

/** Keeps the Rust side's Sentry/telemetry opt-in aligned with user settings. */
export function useMonitoringSync() {
    const errorReportingEnabled = useAppStore((s) => s.appSettings.errorReportingEnabled);
    const anonymousTelemetryEnabled = useAppStore((s) => s.appSettings.anonymousTelemetryEnabled);

    useEffect(() => {
        syncTauriMonitoringPreferences(errorReportingEnabled, anonymousTelemetryEnabled);
    }, [errorReportingEnabled, anonymousTelemetryEnabled]);
}
