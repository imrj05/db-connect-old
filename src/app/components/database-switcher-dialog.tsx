import { Check, Database } from "lucide-react";
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { useAppStore } from "@/stores/useAppStore";
import { useActiveConnection, useActiveConnectionId } from "@/app/hooks/use-active-connection";

interface DatabaseSwitcherDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function DatabaseSwitcherDialog({ open, onOpenChange }: DatabaseSwitcherDialogProps) {
    const connectionId = useActiveConnectionId();
    const connection = useActiveConnection();
    const connectionDatabases = useAppStore((s) => s.connectionDatabases);
    const selectedDatabases = useAppStore((s) => s.selectedDatabases);
    const selectDatabase = useAppStore((s) => s.selectDatabase);

    const databases = connectionId ? connectionDatabases[connectionId] ?? [] : [];
    const selected = connectionId ? selectedDatabases[connectionId] : undefined;

    return (
        <CommandDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Change Database"
            description="Select a database for the active connection."
            className="sm:max-w-xl"
            width="min(40rem, 92vw)"
        >
            <Command shouldFilter>
                <CommandInput
                    placeholder={
                        connection
                            ? `Search ${connection.name} databases...`
                            : "Search databases..."
                    }
                />
                <CommandList>
                    <CommandEmpty>No databases found.</CommandEmpty>
                    <CommandGroup heading="Current Connection Databases">
                        {databases.map((database) => (
                            <CommandItem
                                key={database}
                                value={database}
                                onSelect={() => {
                                    if (!connectionId) return;
                                    onOpenChange(false);
                                    void selectDatabase(connectionId, database);
                                }}
                                className="gap-2"
                            >
                                <Database size={13} className="text-muted-foreground/60" />
                                <span className="min-w-0 flex-1 truncate font-mono text-[12px]">
                                    {database}
                                </span>
                                {database === selected && <Check size={13} className="text-primary" />}
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </Command>
        </CommandDialog>
    );
}
