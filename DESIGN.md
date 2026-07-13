# Design System: DB Connect

## 1. Visual Theme & Atmosphere

DB Connect is a database client built for clarity and focus. The visual system is guided by a single principle: **comfortable precision**. Every surface, every color, every typographic decision is chosen to reduce cognitive overhead while keeping data front and center.

The design language is **macOS-native**, and literally so: the palette is the real AppKit `NSColor` system — system + semantic colors read out of the OS, not approximated. The interface uses the platform's system fonts (SF Pro for UI, SF Mono for data) with a single **blue interactive accent** (`--primary` = `controlAccentColor`, `#007AFF`) that drives CTAs, selection/active tints, links, focus rings, and the live-connection dot. The title bar and sidebar form a single solid **chrome rail** (`--sidebar`), recessed below the canvas so content and white cards read as lifted above it. Floating surfaces (menus, popovers, dialogs) are frosted — translucent with backdrop blur over an `NSVisualEffectView` vibrancy layer; content panes stay opaque. In-flow panels remain flat and are separated by hairline borders — Apple separates in-flow content with hairlines, never elevation. Beyond the blue accent, **the only saturated colors are the safety tags** (§2.2, §7) — green/amber/red — so a warm/danger hue always means an environment or status signal.

**Density:** 6/10 (Comfortable Data). Row height is 32px. Panels breathe. Data is legible without crowding.
**Variance:** 3/10 (Predictably Structured). Consistent grid alignment across all panels and controls.
**Motion:** 2/10 (Static Restrained). State transitions are instant or near-instant. No animation for its own sake.

**The Ambient Safety System:** Environment-specific badges signal which database the user is connected to at all times. Red means Production. Amber means Staging. Green means Local. The signal runs through env badges, CTA buttons, and confirmation dialogs, which all adopt the active environment's color when the stakes are real.

> **Removed by request:** the persistent 2px window top border that used to carry this signal. The environment cue now rests entirely on the title-bar badge. This is a deliberate weakening of the peripheral prod warning — the badge is a chip, not something in the corner of your eye while you type `DELETE`. If prod accidents ever happen, restoring the border is the first thing to reach for.

---

## 2. Color Palette & Roles

All colors are expressed in the **standard shadcn token vocabulary** — there is no app-specific color layer beyond `--success`/`--warning`, the env-safety tokens (§7), and `--selection`. The values are the real macOS system colors, read from AppKit rather than eyeballed.

Two properties of Apple's system are load-bearing and must be preserved when editing tokens:

1. **Labels and separators are alpha over the surface, not fixed greys.** `labelColor` is black/white at 85%; `separatorColor` at ~10%. Compositing is what makes text sit *in* a surface rather than on it, and it keeps every surface (canvas, card, sidebar) automatically consistent — change a surface and the labels still land correctly.
2. **Apple ships two variants of each hue:** a vivid *fill* (`systemRed` `#FF383C`) and an accessible variant for text. We use the accessible ones, because `systemRed` as text on white measures only 3.3:1 — and the env-safety signal is the one thing in this app that must never be hard to read.

> **One deliberate deviation from Apple.** `secondaryLabelColor` is 49.8% alpha, which measures **3.95:1** on white — it *fails* WCAG AA for body text. PRODUCT.md commits to AA, so `--muted-foreground` uses **56%**, the lowest alpha that clears 4.5:1 on all three light surfaces (worst case: the sidebar rail, 4.66:1). Faithful to the structure; honest about the bar.

### 2.1 Light (aqua)

| Token | Value | NSColor source | Role |
|-------|-------|----------------|------|
| `--background` | `#F6F6F8` | window canvas | Base canvas |
| `--sidebar` | `#E9E9EC` | sidebar material | Title bar + sidebar chrome (recessed rail) |
| `--card` / `--popover` | `#FFFFFF` | `controlBackgroundColor` | Cards, panels, menus |
| `--muted` / `--secondary` | `rgb(0 0 0 / .06)` | `systemFill` family | Resting fills |
| `--accent` / `--sidebar-accent` | `rgb(0 0 0 / .10)` | `systemFill` family | Hover / active surface |
| `--foreground` | `rgb(0 0 0 / .85)` | `labelColor` | Primary text, data values |
| `--muted-foreground` | `rgb(0 0 0 / .56)` | `secondaryLabelColor`* | Labels, column headers, placeholders |
| `--border` | `rgb(0 0 0 / .10)` | `separatorColor` | Hairlines |
| `--input` | `rgb(0 0 0 / .16)` | — | Control / field outlines |
| `--primary` / `--ring` | `#007AFF` | `controlAccentColor` | CTAs, selection, active, focus, links |
| `--selection` | `#B3D7FF` | `selectedTextBackgroundColor` | Text selection |

\* nudged from Apple's 49.8% to 56% for AA — see the deviation note above.

**Fills are alpha, not opaque — and this is load-bearing.** A fill has to sit on the
canvas, on a card, on the sidebar rail and on a grid row, and in dark those are at
very different lightnesses (`#1C1C1E`, `#2C2C2E`, `#232325`, `#1E1E1E`). A single
opaque value cannot land the same on all of them: the old `--muted`/`--secondary`
were `#2C2C2E`, *identical to `--card`*, so every muted fill on a card was invisible
in dark mode, and hover states did not mirror light's. Composited, each fill is a
fixed perceptual step on whatever surface it lands on:

| | resting (6%) | hover / active (10%) |
|---|---|---|
| Light | ≈ −5 L* | ≈ −9 L* |
| Dark | ≈ +6 L* | ≈ +10 L* |

If you ever replace these with hex values, dark mode's interaction states will
silently drift away from light's again.

### 2.2 Dark (darkAqua)

Elevation follows Apple's dark ladder: `systemBackground #1C1C1E` → `secondarySystemBackground #2C2C2E` → `tertiary #3A3A3C`.

| Token | Value | NSColor source | Role |
|-------|-------|----------------|------|
| `--background` | `#1C1C1E` | `windowBackgroundColor` | Base canvas |
| `--sidebar` | `#232325` | — | Chrome rail |
| `--card` / `--popover` | `#2C2C2E` | secondary system bg | Cards, panels, menus |
| `--muted` / `--secondary` | `rgb(255 255 255 / .06)` | `systemFill` family | Resting fills |
| `--accent` / `--sidebar-accent` | `rgb(255 255 255 / .10)` | `systemFill` family | Hover / active surface |
| `--foreground` | `rgb(255 255 255 / .85)` | `labelColor` | Primary text |
| `--muted-foreground` | `rgb(255 255 255 / .55)` | `secondaryLabelColor` | Labels (already clears AA) |
| `--border` | `rgb(255 255 255 / .10)` | `separatorColor` | Hairlines |
| `--primary` / `--ring` | `#0A84FF` | `systemBlue` (dark) | CTAs, selection, focus |
| `--selection` | `#3F638B` | `selectedTextBackgroundColor` | Text selection |

### 2.3 Data-grid rows

The grid is the product's main surface, so it gets first-class tokens rather than
borrowing `--card`/`--muted` — which are *identical* in dark mode, so striping
with them showed nothing at all. Values are `NSColor.alternatingContentBackgroundColors`,
i.e. exactly what `NSTableView` stripes with.

| Token | Light | Dark | Role |
|-------|-------|------|------|
| `--row` | `#FFFFFF` | `#1E1E1E` | Even rows, grid canvas |
| `--row-alt` | `#F4F5F5` | `#292929` | Odd rows |

Apple's dark alternate is white @ 4.7% over `#1E1E1E`; it is pre-composited here
so a selection tint can layer on top without double-compositing.

Row selection is `bg-primary/15` plus an **inset** 2px leading bar. It must stay
inset: a real `border-l-2` on only the selected row shifts every cell 2px right
as the user arrows down the grid.

**The grid always fills its pane.** A ResizeObserver measures the viewport, and:
- horizontal slack is handed to the **last column**, never a filler column — every
  other column keeps the exact width the user dragged it to;
- vertical slack becomes inert **filler rows** that continue the stripe parity, so
  the grid doesn't stop dead at the last record.

Both fall to zero when the data overflows the pane, at which point it just scrolls.

### 2.4 Environmental Safety Accents

The only saturated colors in the system. Apple's **accessible** red/amber/green, held to AA as text because they carry the safety signal.

| Token | Light / Dark | CSS Var | Role |
|-------|--------------|---------|------|
| **Prod Red** | `#D70015` / `#FF6961` | `--env-prod` / `--destructive` | Production badge, destructive CTAs |
| **Staging Amber** | `#A05E00` / `#FF9F0A` | `--env-staging` / `--warning` | Staging badge, pending edits |
| **Local Green** | `#1E7A34` / `#30DB5B` | `--env-local` / `--success` | Local badge, success states |

`--destructive`, `--warning` and `--success` carry the same three safety hues, so safety and general UI semantics stay in lockstep. The blue accent is reserved for interaction; a warm hue always signals an environment or status.

In **dark mode the semantic pairing inverts**: the fill is the light tint and the label is dark (`--destructive-foreground: #1C1C1E`). White on `#FF6961` would be 2.6:1.

**Environmental CTA Rule:** The primary action button always inherits the active environment color.

### 2.3 SQL Syntax Highlighting

SQL syntax colors in the editor come from the user-selected CodeMirror theme (Editor → Syntax highlighting settings, one theme per appearance mode). They are intentionally not driven by app tokens. The Ambient Safety semantics (destructive red, modifying amber) still apply outside the editor — in confirmation dialogs, badges, and CTAs — via `--env-prod` / `--env-staging` / `--env-local`.

---

## 3. Typography Rules

### Font Families

| Role | Font | CSS Variable | Stack |
|------|------|-------------|-------|
| **UI / Interface** | System (SF Pro on macOS) | `--font-sans` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "Segoe UI", Roboto, sans-serif` |
| **Data / Code / SQL** | System Mono (SF Mono on macOS) | `--font-mono` | `ui-monospace, "SF Mono", Menlo, Monaco, "Cascadia Code", monospace` |

Fonts remain user-selectable (Settings → Fonts); the settings apply at runtime by overriding `--font-sans` / `--font-mono` on the root element. The defaults above are the platform's native UI fonts.

### Type Scale

| Role | Size | Weight | Letter Spacing | Use |
|------|------|--------|----------------|-----|
| **Page Title** | 22–28px | 600 | -0.01em | Screen headings |
| **Section Label** | 11px | 600 | 0.06em | Section headers — uppercase |
| **Body / Form Label** | 13–14px | 500 | 0 | Nav items, modal body text |
| **Small Metadata** | 11–12px | 400 | 0 | Connection subtext, timestamps |
| **Data / Table Cell** | 13px | 400 | 0 | All table cell content — mono |
| **Code / SQL** | 13px | 400 | 0 | SQL editor, code blocks — mono |
| **Env Badge** | 9–10px | 700 | 0.10em | "PROD", "STG", "LCL" — uppercase |
| **Table Header** | 11px | 600 | 0.06em | Column headers — uppercase |
| **Button** | 12–13px | 500–600 | 0 | Button labels |

### Typography Principles

- **Data is always monospace.** Any value that a user typed, queried, or came from a database renders in the mono stack — connection strings, query text, cell values, timestamps.
- **Hierarchy via weight, not size.** A 13px connection name (weight 500) and its host:port (weight 400 + muted color) create clear hierarchy without size difference.
- **Section labels use modest uppercase.** `letter-spacing: 0.06em` — readable, not aggressive.
- **Sentence case everywhere else.** Buttons, settings rows, empty states — sentence case, not title case.

---

## 4. Component Specifications

### 4.1 Buttons

**Primary Action (Blue accent)**
- Background: `--primary` (`#007AFF` light / `#0A84FF` dark)
- Text: `--primary-foreground` (white)
- 12–13px, weight 500–600, padding `6px 14px`, `rounded-md`
- Hover: `brightness(1.08)`

**Destructive Action (System Red)**
- Background: `--destructive`
- Text: white, `rounded-md`
- Use: "Connect to Prod →", "Execute (prod)", confirm destructive dialogs

**Ghost / Secondary**
- Background: transparent; text `--muted-foreground`
- Border: `1px solid var(--border)`; hover `--accent` fill; `rounded-md`

**Icon Button**
- 24–28px square, `rounded-md`
- No visible border at rest, `--accent` fill on hover

### 4.2 Radius Scale

Stepped scale derived from `--radius: 0.625rem` (10px) via the shadcn formula (`sm = −4px`, `md = −2px`, `lg = base`, `xl = +4px`). Small controls stay crisp; containers get progressively softer, matching macOS control geometry.

| Utility | Value | Use |
|---------|-------|-----|
| `rounded-sm` | 6px | Badges, chips, env badges, small controls |
| `rounded-md` | 8px | Buttons, inputs, menu items, tabs |
| `rounded-lg` / `var(--radius)` | 10px | Toolbars, icon buttons, popovers |
| `rounded-xl` | 14px | Cards, dialogs, command palette |

### 4.3 Tabs

- **Container:** translucent toolbar strip (`bg-sidebar/95`), `border-b` hairline
- **Inactive tab:** transparent bg, `text-foreground/60`, `border border-transparent`
- **Active tab:** `bg-muted`, `text-foreground`, hairline border
- **Tab height:** 32px (`h-8`)

### 4.4 Sidebar (macOS source list)

- Background: `--sidebar` — translucent; native vibrancy shows through on macOS/Windows (opaque fallback elsewhere)
- Right border: `1px solid var(--border)` hairline
- Item hover: `--sidebar-accent`; item active: `bg-primary/15` tinted selection
- Section label: 11px, weight 600, `0.06em` tracking, uppercase, muted
- Tree indent: 16px per level; rows 24–28px

### 4.5 Table Grid

- **Header row:** `--card`, 11px uppercase, `--muted-foreground`, hairline `border-b`
- **Data row height:** 32px
- **Alternate rows:** `bg-muted/40` striping
- **Selected row:** `bg-primary/15` + left edge indicator
- **Selected cell:** `bg-primary/15` + `ring-1 ring-primary/60`
- **Pending edit cell:** `bg-warning/10` + `ring-1 ring-warning/60`
- **Cell text:** mono 13px, `--foreground`
- **NULL cell:** `--muted-foreground`, italic style

### 4.6 Status Bar

- Background: `--card`; top hairline border; height 28px (`h-7`)
- Text: 11px, monospace, `--muted-foreground`
- Connection dot: 7px circle, `text-primary` + `animate-pulse` when connected

### 4.7 Dialogs & Modals

| Size | Use |
|------|-----|
| `sm` | Confirmation dialogs, destructive confirms |
| `md` | Forms, connection editor, settings rows |
| `lg` | Settings page, workspace dialogs, import flows |

- Background: `--popover`; menus/popovers frost at `bg-popover/70` + `backdrop-blur-2xl`
- `rounded-xl`, `shadow-xl`, hairline ring (`ring-1 ring-foreground/10`)

---

## 5. Surface Hierarchy

Surfaces step in lightness as they stack upward, using the standard shadcn ladder directly:

```
--background   canvas, content panes        deepest
--sidebar      sidebar (translucent, vibrancy behind)
--card         cards, grid chrome, status bar
--popover      menus, popovers, dialogs     highest
--muted        muted fills, striping
--accent       hover fills
```

**Elevation rule:** in-flow surfaces are flat, separated by hairline borders (`--border`). Shadows exist only on floating elements — menus and popovers carry `shadow-md`/`shadow-lg`, dialogs `shadow-xl` — via a soft, large-blur, low-alpha ramp. Never add shadows to in-flow panels, cards at rest, or table chrome.

---

## 6. Focus States

- Never remove focus outlines without a visible replacement.
- All interactive controls use `focus-visible:ring-3 focus-visible:ring-ring/50` (the shadcn control convention) or equivalent.
- Focus ring color: `--ring` = the blue accent — matches the selection tint so keyboard focus reads as native.
- Icon buttons, inline edit inputs, filter controls, and custom menu rows must maintain visible keyboard focus.

---

## 7. Env Safety System

The environment badge in the title bar reflects the active connection's environment:

| Environment | Color | Light / Dark | Token |
|-------------|-------|--------------|-------|
| Production | Red | `#D70015` / `#FF6961` | `--env-prod` |
| Staging | Amber | `#A05E00` / `#FF9F0A` | `--env-staging` |
| Local | Green | `#1E7A34` / `#30DB5B` | `--env-local` |

All three clear WCAG AA as text on every surface (§2), and are never colour-alone — each is paired with a PROD / STG / LCL badge.

The `--env-prod` / `--env-staging` / `--env-local` tokens drive the env badge and CTA buttons when a prod/staging connection is active. There is no `--env-color` runtime variable any more — it existed only to colour the removed top border.

---

## 8. Shared Component Primitives

The shared layer lives in `src/components/ui/` (shadcn-based, Radix-backed). Reach for these before hand-rolling:

**Custom primitives**

- `EmptyState` (`empty-state.tsx`) — icon + title + description + optional action + optional keyboard shortcut hint. The only sanctioned empty-state treatment; do not hand-roll centered muted-text placeholders.
- `Field` / `FieldContent` / `FieldTitle` / `FieldDescription` (`field.tsx`) — settings and form rows: label + description + control. Used throughout the settings page.
- `Kbd` / `KbdGroup` (`kbd.tsx`) — keyboard shortcut chips (shortcuts help, empty-state hints).
- `Skeleton` (`skeleton.tsx`) — loading placeholders that preserve layout; prefer over centered spinners for full-view loads.

**Standard shadcn set**: `Button`, `Badge`, `Dialog`, `AlertDialog`, `Select`, `Switch`, `ToggleGroup`, `Tabs`, `Table`, `Tooltip`, `ContextMenu`, `DropdownMenu`, `Card`, `Input`, `Textarea`, `Popover`, `Command`, `Sidebar`, and the rest of `src/components/ui/`. All carry the focus-ring and state conventions of §6; use their variants rather than overriding styles inline.

Status badges for env/diff states are currently local one-offs (e.g. `StatusBadge` inside `schema-diff-view.tsx`); promote to a shared primitive if a third usage appears.

---

## 9. Theming Model

The app ships exactly two themes: **light** (`:root`) and **dark** (`.dark` on the root element), both expressed **entirely** in the standard shadcn token vocabulary (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1..5`, `--sidebar-*`) plus exactly two sanctioned extensions: the `--success`/`--warning` semantic pair and the env-safety tokens (`--env-prod/staging/local/color`, §7). There is no other custom token layer; component styling composes standard Tailwind utilities over these tokens.

There are no named theme variants. SQL editor syntax colors come from the selected CodeMirror theme (Editor settings), not from app tokens. Native window vibrancy is applied by the Rust shell (macOS `NSVisualEffectMaterial::Sidebar`, Windows mica) and signaled to CSS via `data-vibrancy` on the root element; every translucent surface has an opaque compositing fallback.
