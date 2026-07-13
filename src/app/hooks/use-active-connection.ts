import { useAppStore } from "@/stores/useAppStore";
import type { ConnectionConfig } from "@/types";

/**
 * The connection the shell considers "current" — what the env-safety colour and
 * the database switcher both key off. Falls back through the explicitly selected
 * connection, the active tab's connection, then the first live one.
 */
export function useActiveConnectionId(): string | null {
    const activeConnectionId = useAppStore((s) => s.activeConnectionId);
    const activeFunction = useAppStore((s) => s.activeFunction);
    const connectedIds = useAppStore((s) => s.connectedIds);

    return activeConnectionId ?? activeFunction?.connectionId ?? connectedIds[0] ?? null;
}

export function useActiveConnection(): ConnectionConfig | null {
    const id = useActiveConnectionId();
    const connections = useAppStore((s) => s.connections);

    if (!id) return null;
    return connections.find((c) => c.id === id) ?? null;
}
