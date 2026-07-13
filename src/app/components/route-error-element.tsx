import { useEffect } from "react";
import { useRouteError } from "react-router";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { captureReactError } from "@/lib/monitoring";

/**
 * A data router installs its own error boundary per route, which would catch
 * render errors before the ErrorBoundary class ever sees them and swap in
 * react-router's default error page. This mirrors ErrorBoundary's UI and
 * reporting so a crash inside a route looks the same as one anywhere else.
 */
export function RouteErrorElement() {
    const error = useRouteError();
    const message = error instanceof Error ? error.message : "An unexpected error occurred";

    useEffect(() => {
        console.error("Route error:", error);
        if (error instanceof Error) captureReactError(error, {});
    }, [error]);

    return (
        <div className="h-full w-full flex flex-col items-center justify-center bg-background text-foreground gap-4 p-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10">
                <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div className="text-center space-y-2">
                <h2 className="text-lg font-semibold">Something went wrong</h2>
                <p className="text-sm text-muted-foreground max-w-md">{message}</p>
            </div>
            <Button onClick={() => window.location.reload()} className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Reload App
            </Button>
        </div>
    );
}
