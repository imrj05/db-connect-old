import { useNavigate } from "react-router";
import ConnectionDialog from "@/features/connections/connection-dialog-modal";
import { ROUTES } from "@/app/navigation";

/**
 * The full-pane connection form. The dialog component itself stays
 * router-agnostic — it takes `onClose` as a prop, so it can still be mounted as
 * a modal elsewhere (and its tests need no router).
 */
export function NewConnectionPage() {
    const navigate = useNavigate();
    return <ConnectionDialog mode="page" onClose={() => navigate(ROUTES.workspace)} />;
}
