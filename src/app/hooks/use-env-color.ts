import { useEffect } from "react";
import { resolveEnv, envColorValue, type EnvKind } from "@/lib/env-safety";
import type { ConnectionConfig } from "@/types";

/**
 * Ambient Safety System (DESIGN.md §7) — drives the `--env-color` token from
 * the active connection's environment. `null` when nothing is live, so the env
 * bar reads neutral rather than a misleading default green.
 */
export function useEnvColor(activeConnection: ConnectionConfig | null) {
    const envKind: EnvKind | null = activeConnection
        ? resolveEnv(activeConnection.group)
        : null;

    useEffect(() => {
        document.documentElement.style.setProperty("--env-color", envColorValue(envKind));
    }, [envKind]);
}

/**
 * Native window materials (macOS vibrancy / Windows mica): mark the root so
 * html/body go transparent and the material shows behind the sidebar. Browsers
 * and Linux keep the opaque background fallback.
 */
export function useWindowVibrancy() {
    useEffect(() => {
        const isTauri = "__TAURI_INTERNALS__" in window;
        const ua = navigator.userAgent;
        if (!isTauri || !(ua.includes("Mac") || ua.includes("Windows"))) return;

        document.documentElement.dataset.vibrancy = "true";
        // index.html paints an opaque anti-flash background at boot; clear it
        // so the material can show through.
        document.documentElement.style.backgroundColor = "transparent";
    }, []);
}
