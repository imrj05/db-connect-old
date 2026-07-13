import { useCallback, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Loader2 } from "lucide-react";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/useAppStore";

interface CloseAppDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function CloseAppDialog({ open, onOpenChange }: CloseAppDialogProps) {
    const connections = useAppStore((s) => s.connections);
    const connectedIds = useAppStore((s) => s.connectedIds);
    const disconnectConnection = useAppStore((s) => s.disconnectConnection);
    const [isClosing, setIsClosing] = useState(false);

    const activeConnections = connections.filter((c) => connectedIds.includes(c.id));

    const handleCloseApp = useCallback(async () => {
        setIsClosing(true);
        // Disconnect gracefully before the window goes away
        await Promise.all(connectedIds.map((id) => disconnectConnection(id).catch(() => { })));
        await getCurrentWindow().close();
    }, [connectedIds, disconnectConnection]);

    return (
        <AlertDialog open={open} onOpenChange={(o) => { if (!isClosing) onOpenChange(o); }}>
            <AlertDialogContent className="max-w-sm">
                <AlertDialogHeader>
                    <AlertDialogTitle>Close DB Connect?</AlertDialogTitle>
                    <AlertDialogDescription asChild>
                        <div className="flex flex-col gap-2">
                            {activeConnections.length > 0 ? (
                                <>
                                    <span>
                                        The following{" "}
                                        {activeConnections.length === 1
                                            ? "connection"
                                            : `${activeConnections.length} connections`}{" "}
                                        will be disconnected:
                                    </span>
                                    <ul className="flex flex-col gap-1">
                                        {activeConnections.map((c) => (
                                            <li
                                                key={c.id}
                                                className="flex items-center gap-2 px-2 py-1 rounded bg-muted text-[11px] font-mono text-foreground/80"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                                                {c.name ?? c.host}
                                            </li>
                                        ))}
                                    </ul>
                                    <span className="text-muted-foreground">
                                        Any unsaved query changes will be lost.
                                    </span>
                                </>
                            ) : (
                                <span>Any unsaved query changes will be lost.</span>
                            )}
                        </div>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel autoFocus disabled={isClosing}>
                        Cancel
                    </AlertDialogCancel>
                    <Button
                        variant="default"
                        disabled={isClosing}
                        onClick={handleCloseApp}
                        className="gap-2"
                    >
                        {isClosing ? (
                            <>
                                <Loader2 size={12} className="animate-spin" />
                                Disconnecting…
                            </>
                        ) : (
                            "Close App"
                        )}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
