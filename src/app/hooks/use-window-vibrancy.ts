import { useEffect } from "react";

/**
 * Native window materials (macOS vibrancy / Windows mica): mark the root so
 * html/body go transparent and the material shows through behind the chrome.
 * Requires `macOSPrivateApi: true` in tauri.conf.json — without it Tauri refuses
 * the transparent window and falls back to an opaque white one, which turns
 * every un-painted region into a white gap.
 *
 * Browsers and Linux keep the opaque background fallback.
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
