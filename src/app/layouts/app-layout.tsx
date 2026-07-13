import { Suspense, lazy, useCallback, useState } from "react";
import { Outlet, useMatch, useNavigate, useNavigation } from "react-router";
import Sidebar from "@/features/explorer/app-sidebar-panel";
import TitleBar from "@/app/title-bar";
import { CommandPalette } from "@/features/command-palette/command-palette";
import ConnectionDialog from "@/features/connections/connection-dialog-modal";
import { Onboarding, shouldShowOnboarding } from "@/features/onboarding/app-onboarding-screen";
import { Toaster } from "@/components/ui/sonner";
import { ShortcutsHelpDialog } from "@/app/shortcuts-help-dialog";
import { CloseAppDialog } from "@/app/components/close-app-dialog";
import { DatabaseSwitcherDialog } from "@/app/components/database-switcher-dialog";
import { LazyViewFallback } from "@/app/components/lazy-view-fallback";
import { ROUTES } from "@/app/navigation";
import { useAppStore } from "@/stores/useAppStore";
import { useBootSplash } from "@/app/hooks/use-boot-splash";
import { useMonitoringSync } from "@/app/hooks/use-monitoring-sync";
import { useLicenseCheck } from "@/app/hooks/use-license";
import { useWindowVibrancy } from "@/app/hooks/use-window-vibrancy";
import { useUiScaling } from "@/app/hooks/use-ui-scaling";
import { useUpdateCheck } from "@/app/hooks/use-update-check";
import { useSidebarResize } from "@/app/hooks/use-sidebar-resize";
import { useAppShortcuts } from "@/app/hooks/use-app-shortcuts";
import { useTabShortcuts } from "@/app/hooks/use-tab-shortcuts";

const UpdateDialog = lazy(() =>
    import("@/features/updates/update-dialog").then((m) => ({ default: m.UpdateDialog })),
);
const LicenseActivationDialog = lazy(() =>
    import("@/features/licensing/license-activation-dialog").then((m) => ({ default: m.LicenseActivationDialog })),
);

export function AppLayout() {
    const navigate = useNavigate();
    const navigation = useNavigation();
    const onNewConnection = !!useMatch(ROUTES.newConnection);

    const theme = useAppStore((s) => s.theme);
    const connections = useAppStore((s) => s.connections);
    const connectedIds = useAppStore((s) => s.connectedIds);
    const sidebarCollapsed = useAppStore((s) => s.sidebarCollapsed);
    const connectionDialogOpen = useAppStore((s) => s.connectionDialogOpen);
    const editingConnection = useAppStore((s) => s.editingConnection);
    const setConnectionDialogOpen = useAppStore((s) => s.setConnectionDialogOpen);
    const setEditingConnection = useAppStore((s) => s.setEditingConnection);
    const licenseCheck = useAppStore((s) => s.licenseCheck);
    const licenseDialogOpen = useAppStore((s) => s.licenseDialogOpen);
    const setLicenseCheck = useAppStore((s) => s.setLicenseCheck);
    const setLicenseDialogOpen = useAppStore((s) => s.setLicenseDialogOpen);

    const [onboardingDone, setOnboardingDone] = useState(false);
    const [showCloseApp, setShowCloseApp] = useState(false);
    const [databaseSwitcherOpen, setDatabaseSwitcherOpen] = useState(false);
    const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);

    const isLoading = useBootSplash();
    useMonitoringSync();
    useLicenseCheck();
    useWindowVibrancy();
    useUiScaling(!isLoading);

    const { updateInfo, showUpdateDialog, dismissUpdate } = useUpdateCheck();
    const { sidebarRef, sidebarWidth, onMouseDown } = useSidebarResize();

    useAppShortcuts({
        onOpenDatabaseSwitcher: useCallback(() => setDatabaseSwitcherOpen(true), []),
        onToggleShortcutsHelp: useCallback(() => setShowShortcutsHelp((v) => !v), []),
    });
    useTabShortcuts(useCallback(() => setShowCloseApp(true), []));

    const showOnboarding = !onboardingDone && shouldShowOnboarding(connections.length > 0);

    // Keep the sidebar out of the way until there's something to explore; once
    // connected, defer to the user's manual toggle.
    const sidebarHidden =
        sidebarCollapsed ||
        connections.length === 0 ||
        connectedIds.length === 0 ||
        showOnboarding ||
        onNewConnection;

    if (isLoading) {
        // The index.html boot splash is still covering the viewport — render
        // nothing so it stays put without a flicker.
        return null;
    }

    return (
        <>
            {/* app-wrapper and <main> stay transparent so the native window
                material (vibrancy) shows behind the sidebar; the content pane
                below is opaque. Without vibrancy the body's opaque
                bg-background is the fallback. */}
            <div id="app-wrapper" className="h-full flex flex-col text-foreground overflow-hidden font-sans">
                {/* The 2px ambient-safety top border was removed by request. The
                    environment signal now rests entirely on the PROD/STG/LCL badge
                    in the title bar — see DESIGN.md §7. */}
                <TitleBar />
                <main className="relative z-0 flex flex-1 overflow-hidden">
                    {/* Sidebar — collapses smoothly, and lives outside <Outlet/> so
                        it survives navigation with its drag-resize refs intact. */}
                    <div
                        ref={sidebarRef}
                        style={{
                            width: sidebarHidden ? 0 : sidebarWidth,
                            minWidth: sidebarHidden ? 0 : sidebarWidth,
                        }}
                        className="h-full shrink-0 overflow-hidden border-r border-border transition-[width,min-width] duration-200 ease-in-out"
                        aria-hidden={sidebarHidden}
                    >
                        {!sidebarHidden && <Sidebar />}
                    </div>
                    {!sidebarHidden && (
                        <div
                            onMouseDown={onMouseDown}
                            role="separator"
                            aria-orientation="vertical"
                            aria-label="Resize sidebar"
                            // bg-background is load-bearing, not decoration: this strip is
                            // 8px wide and used to have no background at all, so on a
                            // transparent window it was a hole straight through to the
                            // desktop (and, while transparency was broken, to white).
                            className="relative z-10 h-full w-2 shrink-0 cursor-col-resize bg-background before:absolute before:inset-y-0 before:left-1/2 before:w-px before:-translate-x-1/2 before:bg-border before:transition-colors hover:before:bg-primary/35"
                        />
                    )}
                    <div className="flex h-full min-w-0 flex-1 overflow-hidden bg-background">
                        {showOnboarding ? (
                            <Onboarding
                                onDone={() => setOnboardingDone(true)}
                                onOpenConnectionPage={() => {
                                    setEditingConnection(null);
                                    navigate(ROUTES.newConnection);
                                }}
                            />
                        ) : navigation.state === "loading" ? (
                            // A lazy route blocks navigation while its chunk
                            // resolves; without this the previous view would sit
                            // frozen on screen instead of showing the spinner.
                            <LazyViewFallback />
                        ) : (
                            <Outlet />
                        )}
                    </div>
                </main>
                <CommandPalette />
                <DatabaseSwitcherDialog
                    open={databaseSwitcherOpen}
                    onOpenChange={setDatabaseSwitcherOpen}
                />
                {connectionDialogOpen && (
                    <ConnectionDialog
                        initialData={editingConnection ?? undefined}
                        onClose={() => {
                            setConnectionDialogOpen(false);
                            setEditingConnection(null);
                        }}
                    />
                )}
                <CloseAppDialog open={showCloseApp} onOpenChange={setShowCloseApp} />
                {updateInfo && (
                    <Suspense fallback={null}>
                        <UpdateDialog
                            open={showUpdateDialog}
                            updateInfo={updateInfo}
                            onSkip={dismissUpdate}
                        />
                    </Suspense>
                )}
                <ShortcutsHelpDialog open={showShortcutsHelp} onOpenChange={setShowShortcutsHelp} />
                <Suspense fallback={null}>
                    <LicenseActivationDialog
                        open={licenseDialogOpen}
                        reason={licenseCheck?.reason}
                        onActivated={(result) => {
                            setLicenseCheck(result);
                            setLicenseDialogOpen(false);
                        }}
                        onClose={() => setLicenseDialogOpen(false)}
                    />
                </Suspense>
            </div>
            <Toaster position="top-center" richColors theme={theme} />
        </>
    );
}
