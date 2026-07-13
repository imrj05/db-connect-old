import { useEffect, useLayoutEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { DB_FONT_SANS, DB_FONT_MONO, DB_FONT_SANS_STACK, DB_FONT_MONO_STACK } from "@/lib/fonts";

function sansStack(font: string): string {
    if (font === DB_FONT_SANS) return DB_FONT_SANS_STACK;
    const quoted = font.startsWith('"') || font.startsWith("'");
    return quoted
        ? `${font}, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Helvetica, Arial, sans-serif`
        : `"${font}", sans-serif`;
}

function monoStack(font: string): string {
    if (font === DB_FONT_MONO) return DB_FONT_MONO_STACK;
    const quoted = font.startsWith('"') || font.startsWith("'");
    return quoted
        ? `${font}, ui-monospace, SF Mono, Menlo, Monaco, Consolas, monospace`
        : `"${font}", monospace`;
}

/**
 * Applies the user's UI zoom, font choices and editor theme to the document.
 * `ready` gates the zoom pass — #app-wrapper does not exist until the shell has
 * rendered past the boot splash.
 */
export function useUiScaling(ready: boolean) {
    const theme = useAppStore((s) => s.theme);
    const appSettings = useAppStore((s) => s.appSettings);
    const { uiZoom, uiFontFamily, monoFontFamily, editorDarkTheme, editorLightTheme } = appSettings;

    useLayoutEffect(() => {
        document.documentElement.dataset.editorTheme =
            theme === "dark" ? editorDarkTheme : editorLightTheme;
    }, [theme, editorDarkTheme, editorLightTheme]);

    useEffect(() => {
        const wrapper = document.getElementById("app-wrapper");
        if (!wrapper) return;

        const scale = uiZoom / 100;
        if (scale === 1) {
            // Reset any previously applied zoom styles
            wrapper.style.transform = "";
            wrapper.style.transformOrigin = "";
            wrapper.style.width = "";
            wrapper.style.height = "";
            wrapper.style.position = "";
            wrapper.style.left = "";
            wrapper.style.top = "";
            return;
        }
        wrapper.style.transform = `scale(${scale})`;
        wrapper.style.transformOrigin = "top left";
        wrapper.style.width = `${100 / scale}%`;
        wrapper.style.height = `${100 / scale}%`;
        wrapper.style.position = "absolute";
        wrapper.style.left = "0";
        wrapper.style.top = "0";
    }, [uiZoom, ready]);

    useEffect(() => {
        document.documentElement.style.setProperty("--font-sans", sansStack(uiFontFamily));
        document.documentElement.style.setProperty("--font-mono", monoStack(monoFontFamily));
    }, [uiFontFamily, monoFontFamily]);
}
