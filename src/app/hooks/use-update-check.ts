import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import type { UpdateInfo } from "@/features/updates/update-dialog";

/** Checks for updates shortly after boot. Failures are swallowed — an update
 *  check must never block or interrupt the app. */
export function useUpdateCheck() {
    const [updateInfo, setUpdateInfo] = useState<UpdateInfo | null>(null);
    const [showUpdateDialog, setShowUpdateDialog] = useState(false);

    useEffect(() => {
        const timer = setTimeout(async () => {
            try {
                const info = await invoke<UpdateInfo>("check_for_updates");
                if (info.available) {
                    setUpdateInfo(info);
                    setShowUpdateDialog(true);
                }
            } catch { /* silently ignore */ }
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return { updateInfo, showUpdateDialog, dismissUpdate: () => setShowUpdateDialog(false) };
}
