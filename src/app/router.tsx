import { Navigate, createHashRouter } from "react-router";
import { AppLayout } from "@/app/layouts/app-layout";
import { RouteErrorElement } from "@/app/components/route-error-element";
import { WorkspacePage } from "@/pages/workspace-page";
import { NewConnectionPage } from "@/pages/new-connection-page";
import { ROUTES, setAppNavigator } from "@/app/navigation";

export const router = createHashRouter([
    {
        path: ROUTES.workspace,
        element: <AppLayout />,
        errorElement: <RouteErrorElement />,
        children: [
            { index: true, element: <WorkspacePage /> },
            { path: "connections/new", element: <NewConnectionPage /> },
            { path: "settings", lazy: () => import("@/pages/settings-route") },
            { path: "schema-diff", lazy: () => import("@/pages/schema-diff-route") },
            // A stale or garbage hash (e.g. after a reload) lands on the
            // workspace rather than the router's default 404 page.
            { path: "*", element: <Navigate to={ROUTES.workspace} replace /> },
        ],
    },
]);

// Registered at module scope — before React renders — so a store action can
// navigate even during boot. The dependency runs router → navigation, never the
// reverse, which is what keeps navigation.ts a cycle-free leaf.
setAppNavigator({
    navigate: (to, opts) => { void router.navigate(to, opts); },
    pathname: () => router.state.location.pathname,
});
