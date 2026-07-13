import { Loader2 } from "lucide-react";

/** Shown in the content pane while a lazy route chunk resolves. */
export function LazyViewFallback() {
    return (
        <div className="flex h-full w-full items-center justify-center bg-background">
            <Loader2 className="size-6 animate-spin text-primary/60" />
        </div>
    );
}
