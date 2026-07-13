/**
 * Lazy route module for /settings. react-router's `lazy` option resolves a
 * module whose `Component` export becomes the route element — this is what
 * keeps the settings bundle in its own chunk.
 */
export { SettingsPage as Component } from "@/features/settings/settings-page";
