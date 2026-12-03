import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./app/router";
import "sonner/dist/styles.css";
import "@fontsource-variable/sora";
import "./App.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/app/error-boundary";
import { initMonitoring } from "@/lib/monitoring";

initMonitoring();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <ErrorBoundary>
            <TooltipProvider>
                <RouterProvider router={router} />
            </TooltipProvider>
        </ErrorBoundary>
    </React.StrictMode>,
);
