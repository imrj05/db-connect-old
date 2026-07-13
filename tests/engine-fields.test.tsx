import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EngineFields } from "@/features/connections/components/engine-fields";
import { renderWithProviders } from "./test-utils";

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    div: ({ children, ...props }: React.ComponentProps<"div">) => <div {...props}>{children}</div>,
  },
}));

describe("EngineFields", () => {
  it("renders host, port, credentials and database for postgres", () => {
    const { container } = renderWithProviders(
      <EngineFields
        formData={{ type: "postgresql", host: "localhost", port: 5432, database: "postgres" }}
        showPassword={false}
        onTogglePassword={() => {}}
        onPatch={() => {}}
      />,
    );

    expect(screen.getByText("Host")).toBeInTheDocument();
    expect(screen.getByText("Port")).toBeInTheDocument();
    expect(screen.getByText("Username")).toBeInTheDocument();
    expect(screen.getByText("Password")).toBeInTheDocument();
    expect(screen.getByText("Database Name")).toBeInTheDocument();
    expect(container.querySelector('input[name="db-host"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="db-port"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="db-username"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="db-password"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="db-database"]')).toBeInTheDocument();
  });

  it("renders the same field set for mysql", () => {
    const { container } = renderWithProviders(
      <EngineFields
        formData={{ type: "mysql", host: "localhost", port: 3306, database: "mysql" }}
        showPassword={false}
        onTogglePassword={() => {}}
        onPatch={() => {}}
      />,
    );

    expect(screen.getByText("Database Name")).toBeInTheDocument();
    expect(container.querySelector('input[name="db-host"]')).toBeInTheDocument();
  });

  it("relabels the host field when an SSH tunnel is enabled", () => {
    renderWithProviders(
      <EngineFields
        formData={{ type: "postgresql", host: "db.internal", sshEnabled: true }}
        showPassword={false}
        onTogglePassword={() => {}}
        onPatch={() => {}}
      />,
    );

    expect(screen.getByText("Database Host from SSH Server")).toBeInTheDocument();
    expect(screen.queryByText("Host")).not.toBeInTheDocument();
  });
});
