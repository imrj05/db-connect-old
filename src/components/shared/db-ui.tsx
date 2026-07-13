import React from "react";
import { SiPostgresql, SiMysql } from "react-icons/si";
import type { DatabaseType } from "@/types";

/**
 * Canonical DB logo components used across the layout shell,
 * function output surfaces, connection dialog modal, and onboarding screen.
 */
export const DB_LOGO: Record<DatabaseType, React.FC<{ className?: string }>> = {
    postgresql: ({ className }) => <SiPostgresql className={className} />,
    mysql:      ({ className }) => <SiMysql      className={className} />,
};

/**
 * Actual brand hex colors per DB type (Simple Icons canonical values).
 * Applied directly to SVG icons via currentColor so they show their
 * real brand identity in the engine selector, sidebar, and title bar.
 */
export const DB_COLOR: Record<DatabaseType, string> = {
    postgresql: "text-[#336791]",
    mysql:      "text-[#4479A1]",
};

/**
 * Array form used by the onboarding screen's DB logo row.
 */
export const DB_LOGOS_ARRAY: {
    Icon: React.FC<{ className?: string }>;
    color: string;
    label: string;
}[] = [
    { Icon: SiPostgresql, color: "text-[#336791]", label: "PostgreSQL" },
    { Icon: SiMysql,      color: "text-[#4479A1]", label: "MySQL"      },
];
