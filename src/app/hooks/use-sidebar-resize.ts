import { useCallback, useEffect, useRef, useState } from "react";

const SIDEBAR_MIN = 180;
const SIDEBAR_MAX = 480;
const SIDEBAR_DEFAULT = 260;
const WIDTH_KEY = "db_connect_sidebar_width";

function loadWidth(): number {
    try {
        const saved = localStorage.getItem(WIDTH_KEY);
        if (saved) {
            const n = Number(saved);
            if (n >= SIDEBAR_MIN && n <= SIDEBAR_MAX) return n;
        }
    } catch { /* ignore */ }
    return SIDEBAR_DEFAULT;
}

/**
 * Drag-to-resize for the sidebar. Width is driven by direct DOM mutation during
 * the drag so no React re-render fires per pixel; state is committed only on
 * mouse-up. The owning element must therefore never remount mid-drag.
 */
export function useSidebarResize() {
    const [sidebarWidth, setSidebarWidth] = useState(loadWidth);
    const sidebarRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const startWidth = useRef(0);
    const currentDragWidth = useRef(SIDEBAR_DEFAULT);

    const onMouseDown = useCallback((e: React.MouseEvent) => {
        isDragging.current = true;
        startX.current = e.clientX;
        startWidth.current = sidebarWidth;
        currentDragWidth.current = sidebarWidth;
        // Disable the CSS transition so every pixel lands instantly
        if (sidebarRef.current) sidebarRef.current.style.transition = "none";
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";
    }, [sidebarWidth]);

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;
            const delta = e.clientX - startX.current;
            const next = Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, startWidth.current + delta));
            currentDragWidth.current = next;
            if (sidebarRef.current) {
                sidebarRef.current.style.width = `${next}px`;
                sidebarRef.current.style.minWidth = `${next}px`;
            }
        };
        const onMouseUp = () => {
            if (!isDragging.current) return;
            isDragging.current = false;
            // Re-enable the transition (for the collapse animation), then commit
            if (sidebarRef.current) sidebarRef.current.style.transition = "";
            setSidebarWidth(currentDragWidth.current);
            try {
                localStorage.setItem(WIDTH_KEY, String(currentDragWidth.current));
            } catch { /* ignore */ }
            document.body.style.cursor = "";
            document.body.style.userSelect = "";
        };
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", onMouseUp);
        };
    }, []);

    return { sidebarRef, sidebarWidth, onMouseDown };
}
