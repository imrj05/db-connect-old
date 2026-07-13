import { useEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { licenseCheckOffline, syncLicenseInBackground } from "@/features/licensing/lib/license";

const LICENSE_SERVER = "https://db-connect.rajeshwarkashyap.in";

/** Runs the offline licence check once at boot (non-blocking) and kicks off a
 *  background sync when it passes. Result lands in the store so the title bar
 *  and settings page can read it without prop drilling. */
export function useLicenseCheck() {
    const setLicenseCheck = useAppStore((s) => s.setLicenseCheck);

    useEffect(() => {
        licenseCheckOffline()
            .then((result) => {
                setLicenseCheck(result);
                if (result.ok) void syncLicenseInBackground(LICENSE_SERVER);
            })
            .catch(() => setLicenseCheck({ ok: false, reason: "missing_license" }));
    }, [setLicenseCheck]);
}
