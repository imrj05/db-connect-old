/**
 * Navigation bridge — lets non-React code (Zustand slices) drive the router.
 *
 * This module imports nothing on purpose. Slices need to navigate, but a slice
 * cannot call `useNavigate()`, and importing the router directly would close a
 * cycle: router → pages → store → router. Registration runs the other way
 * (router.tsx imports this), so the cycle cannot form by construction.
 */
export const ROUTES = {
    workspace: "/",
    newConnection: "/connections/new",
    settings: "/settings",
    schemaDiff: "/schema-diff",
} as const;

export interface AppNavigator {
    navigate: (to: string, opts?: { replace?: boolean }) => void;
    pathname: () => string;
}

let navigator: AppNavigator | null = null;

/** Called once at module scope by src/app/router.tsx, before React renders. */
export function setAppNavigator(next: AppNavigator | null) {
    navigator = next;
}

/**
 * Navigate from outside React. Store-driven navigation should pass
 * `{ replace: true }` — it is a side effect of "open a table" or "connect", not
 * a navigation the user chose, so it must not leave a back-button entry.
 *
 * No-ops when the router hasn't been imported (unit tests importing the store
 * standalone), which is the correct behaviour: there is nothing to navigate.
 */
export function appNavigate(to: string, opts?: { replace?: boolean }) {
    navigator?.navigate(to, opts);
}

/** Current pathname, or "/" when the router isn't mounted (tests). */
export function appPathname(): string {
    return navigator?.pathname() ?? ROUTES.workspace;
}
