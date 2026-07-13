import type { StateCreator } from "zustand";
import type { OfflineCheckResult } from "@/features/licensing/lib/license";
import type { AppState } from "../useAppStore";

export interface LicenseSlice {
  // null while the offline check is still in flight
  licenseCheck: OfflineCheckResult | null;
  licenseDialogOpen: boolean;

  setLicenseCheck: (result: OfflineCheckResult | null) => void;
  setLicenseDialogOpen: (open: boolean) => void;
}

export const createLicenseSlice: StateCreator<AppState, [], [], LicenseSlice> = (set) => ({
  licenseCheck: null,
  licenseDialogOpen: false,

  setLicenseCheck: (licenseCheck) => set({ licenseCheck }),
  setLicenseDialogOpen: (licenseDialogOpen) => set({ licenseDialogOpen }),
});
