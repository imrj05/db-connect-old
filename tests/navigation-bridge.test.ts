import { beforeEach, describe, expect, it, vi } from "vitest";
import { ROUTES, appNavigate, appPathname, setAppNavigator } from "@/app/navigation";
import { useAppStore } from "@/stores/useAppStore";
import { resetAppStore } from "./test-utils";

/** Stand-in for the real router, so we can assert what the store asks of it. */
function mockRouter(pathname = ROUTES.workspace) {
    const navigate = vi.fn<(to: string, opts?: { replace?: boolean }) => void>();
    setAppNavigator({ navigate, pathname: () => pathname });
    return navigate;
}

describe("navigation bridge", () => {
    beforeEach(() => {
        resetAppStore();
        setAppNavigator(null);
    });

    it("no-ops when no router is registered", () => {
        // Store actions run in unit tests with no router imported — they must
        // not throw, and pathname falls back to the workspace.
        expect(() => appNavigate(ROUTES.settings)).not.toThrow();
        expect(appPathname()).toBe(ROUTES.workspace);
    });

    it("routes navigation through the registered router", () => {
        const navigate = mockRouter();
        appNavigate(ROUTES.settings);
        expect(navigate).toHaveBeenCalledWith(ROUTES.settings, undefined);
    });
});

describe("store-driven navigation", () => {
    beforeEach(() => {
        resetAppStore();
        setAppNavigator(null);
    });

    it("openNewTab returns the user to the workspace without a history entry", () => {
        const navigate = mockRouter(ROUTES.settings);

        useAppStore.getState().openNewTab();

        // `replace` matters: opening a tab is a side effect, not a navigation the
        // user chose, so Back must not bounce them into the view they left.
        expect(navigate).toHaveBeenCalledWith(ROUTES.workspace, { replace: true });
    });

    it("clearActiveFunction returns to the workspace", () => {
        const navigate = mockRouter(ROUTES.schemaDiff);

        useAppStore.getState().clearActiveFunction();

        expect(navigate).toHaveBeenCalledWith(ROUTES.workspace, { replace: true });
    });
});
