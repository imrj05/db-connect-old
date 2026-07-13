import { useEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";

/**
 * Tab-scoped shortcuts:
 *   ⌘W / Ctrl+W        close the active tab, or ask to quit when none remain
 *   Ctrl+Tab / +Shift  cycle tabs
 *   ⌘1–8 / ⌘9          jump to tab N / last tab (browser convention)
 */
export function useTabShortcuts(onCloseApp: () => void) {
    const tabs = useAppStore((s) => s.tabs);
    const activeTabId = useAppStore((s) => s.activeTabId);
    const closeTab = useAppStore((s) => s.closeTab);
    const switchToTab = useAppStore((s) => s.switchToTab);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "w") {
                e.preventDefault();
                if (activeTabId) closeTab(activeTabId);
                else onCloseApp();
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [activeTabId, closeTab, onCloseApp]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (tabs.length === 0) return;

            if (e.ctrlKey && !e.metaKey && !e.altKey && e.key === "Tab") {
                e.preventDefault();
                const idx = tabs.findIndex((t) => t.id === activeTabId);
                const next = e.shiftKey
                    ? (idx - 1 + tabs.length) % tabs.length
                    : (idx + 1) % tabs.length;
                switchToTab(tabs[next].id);
                return;
            }

            if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
                const digit = Number(e.key);
                if (!Number.isInteger(digit) || digit < 1 || digit > 9) return;
                e.preventDefault();
                const target = digit === 9 ? tabs[tabs.length - 1] : tabs[digit - 1];
                if (target) switchToTab(target.id);
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [tabs, activeTabId, switchToTab]);
}
