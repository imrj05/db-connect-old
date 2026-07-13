import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAppStore } from "@/stores/useAppStore";
import { ROUTES } from "@/app/navigation";

interface AppShortcutHandlers {
    onOpenDatabaseSwitcher: () => void;
    onToggleShortcutsHelp: () => void;
}

/**
 * Global workspace shortcuts:
 *   ⌘T  new tab          ⌘,  settings        ⌘B  toggle sidebar
 *   ⌘N  new connection   ⌘⇧L query log       ⌘⇧M manage connections
 *   ⌘⇧D database switcher                    ?   shortcuts help
 */
export function useAppShortcuts({ onOpenDatabaseSwitcher, onToggleShortcutsHelp }: AppShortcutHandlers) {
    const navigate = useNavigate();
    const openNewTab = useAppStore((s) => s.openNewTab);
    const toggleSidebar = useAppStore((s) => s.toggleSidebar);
    const toggleQueryLog = useAppStore((s) => s.toggleQueryLog);
    const setShowConnectionsManager = useAppStore((s) => s.setShowConnectionsManager);
    const activeConnectionId = useAppStore((s) => s.activeConnectionId);
    const activeFunction = useAppStore((s) => s.activeFunction);
    const connectionDatabases = useAppStore((s) => s.connectionDatabases);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (!(e.metaKey || e.ctrlKey) || e.altKey) return;

            const key = e.key.toLowerCase();
            if (!e.shiftKey && key === "t") {
                e.preventDefault();
                openNewTab();
            }
            if (!e.shiftKey && key === ",") {
                e.preventDefault();
                navigate(ROUTES.settings);
            }
            if (!e.shiftKey && key === "b") {
                e.preventDefault();
                toggleSidebar();
            }
            if (!e.shiftKey && key === "n") {
                e.preventDefault();
                navigate(ROUTES.newConnection);
            }
            if (e.shiftKey && key === "l") {
                e.preventDefault();
                toggleQueryLog();
            }
            if (e.shiftKey && key === "m") {
                e.preventDefault();
                navigate(ROUTES.workspace);
                setShowConnectionsManager(true);
            }
            if (e.shiftKey && key === "d") {
                const connectionId = activeConnectionId ?? activeFunction?.connectionId;
                if (!connectionId) return;
                if ((connectionDatabases[connectionId] ?? []).length === 0) return;
                e.preventDefault();
                onOpenDatabaseSwitcher();
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [
        activeConnectionId,
        activeFunction?.connectionId,
        connectionDatabases,
        navigate,
        onOpenDatabaseSwitcher,
        openNewTab,
        setShowConnectionsManager,
        toggleQueryLog,
        toggleSidebar,
    ]);

    // "?" — only when the user isn't typing into a field
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.key !== "?") return;
            const target = e.target as HTMLElement | null;
            const tag = target?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
            e.preventDefault();
            onToggleShortcutsHelp();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onToggleShortcutsHelp]);
}
