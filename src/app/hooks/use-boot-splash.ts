import { useEffect, useRef, useState } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { captureTelemetry } from "@/lib/monitoring";
import packageJson from "../../../package.json";

/**
 * Owns the boot gate. `index.html` paints a splash that covers the viewport;
 * the shell must render nothing until connections have loaded, then hand off.
 * Returns `true` while the splash should still be covering the app.
 */
export function useBootSplash(): boolean {
    const loadConnections = useAppStore((s) => s.loadConnections);
    const [isLoading, setIsLoading] = useState(true);
    const telemetrySent = useRef(false);

    useEffect(() => {
        setIsLoading(true);
        loadConnections().finally(() => setIsLoading(false));
    }, [loadConnections]);

    useEffect(() => {
        if (isLoading) return;
        document.body.dataset.appReady = "true";
        // Let the splash finish its CSS fade before removing the node.
        const t = setTimeout(() => {
            document.getElementById("boot-splash")?.remove();
        }, 400);
        return () => clearTimeout(t);
    }, [isLoading]);

    useEffect(() => {
        if (isLoading || telemetrySent.current) return;
        telemetrySent.current = true;
        captureTelemetry("app_started", { version: packageJson.version });
    }, [isLoading]);

    return isLoading;
}
