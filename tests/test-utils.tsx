import type { ReactElement, ReactNode } from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAppStore } from "@/stores/useAppStore";

export function renderWithProviders(
  ui: ReactElement,
  options?: { route?: string; wrapper?: ({ children }: { children: ReactNode }) => ReactElement },
) {
  const Wrapper =
    options?.wrapper ??
    (({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[options?.route ?? "/"]}>
        <TooltipProvider>{children}</TooltipProvider>
      </MemoryRouter>
    ));
  return render(ui, { wrapper: Wrapper });
}

export function resetAppStore() {
  useAppStore.setState(useAppStore.getInitialState(), true);
}
