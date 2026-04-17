# Design System Strategy: The Nocturnal Interface

## 1. Overview & Creative North Star: "The Velvet Stage"
The Creative North Star for this design system is **The Velvet Stage**. In high-end communication, the interface should never compete with the human connection; it should frame it. We are moving away from the "utility app" look toward a "digital lounge" aesthetic. 

By utilizing **intentional asymmetry** and **tonal layering**, we create a sense of depth that feels like physical architecture rather than a flat screen. We break the "template" look by using exaggerated typography scales and overlapping glass elements that suggest a continuous, liquid space. This is not just a calling app; it is a premium, private environment for high-stakes conversation.

---

## 2. Colors & Surface Philosophy
The palette is built on "Deep Dark" foundations, using violet and red as emotive signals rather than just functional buttons.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts. Use `surface-container-low` against a `surface` background to create a "pocket" of content. If an element needs to stand out, use elevation, not an outline.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of smoked glass.
- **Base Layer:** `surface` (#080e1a) — The infinite void.
- **Section Layer:** `surface-container` (#131a28) — Defining broad areas like chat lists or participant grids.
- **Card Layer:** `surface-container-high` (#18202f) — Individual interactive units.
- **Active/Floating Layer:** `surface-container-highest` (#1e2637) — Elements that are momentarily "above" the rest, like active speaker tiles.

### The "Glass & Gradient" Rule
To achieve a signature feel, main CTAs should not be flat violet. Use a subtle linear gradient from `primary` (#ba9eff) to `primary-dim` (#8455ef). For navigation bars and overlays, apply `surface-variant` with a **24px backdrop-blur** and 60% opacity to create a "frosted obsidian" effect.

---

## 3. Typography: The Editorial Voice
We use a high-contrast pairing: **Manrope** for expressive display and **Inter** for functional clarity.

- **The Display Scale (Manrope):** Use `display-lg` and `headline-lg` to create "Editorial Moments." In a call screen, the room name or participant count should feel like a magazine header, not a system label.
- **The Body Scale (Inter):** Used for micro-copy and metadata. `body-md` and `label-sm` are the workhorses.
- **Hierarchy through Weight:** Use `title-lg` in Semi-Bold for names, and `body-sm` in Regular for timestamps. The contrast between the oversized Manrope headlines and the precise Inter body text creates a "Custom Built" feel.

---

## 4. Elevation & Depth
In "The Velvet Stage," we reject traditional drop shadows in favor of **Tonal Layering**.

- **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. The subtle shift from absolute black to deep charcoal creates a natural lift.
- **Ambient Shadows:** For floating elements (like the 'End Call' pill), use a highly diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)`. The shadow should feel like a soft glow of darkness rather than a hard edge.
- **The "Ghost Border" Fallback:** If accessibility requires a stroke (e.g., on a search input), use `outline-variant` (#424855) at **15% opacity**. It should be felt, not seen.
- **Glassmorphism:** Use `surface-bright` (#232c3e) at 40% opacity with backdrop blur for control strips. This ensures the video or background color "bleeds" through, softening the interface's edges.

---

## 5. Signature Components

### The "Command" Pill (Buttons)
*   **Primary:** A gradient of `primary` to `primary-dim`. Roundedness: `full` (pill-shape). Height: 56px for high-end feel.
*   **Destructive (End Call):** Solid `tertiary-container` (#fd4e4d). This is the only high-chroma red element allowed. It must feel "heavy" and authoritative.
*   **Secondary:** `surface-container-highest` with a `primary` text color. No border.

### The "Presence" Card (Video/Audio Tiles)
*   **Rules:** Forbid the use of divider lines between participants. Use 16px (Spacing-4) gaps.
*   **Active State:** Instead of a border, an active speaker's card should utilize a subtle outer glow using `primary` at 10% opacity, or scale up by 2%.
*   **Roundedness:** All cards must use `lg` (2rem) or `xl` (3rem) corner radius to feel organic and soft.

### The "Status" Chip
*   Pill-shaped (`full`). Background: `surface-variant`. Text: `on-surface-variant`. Used for "Waiting," "Recording," or "Live" tags.

### Inputs & Fields
*   Background: `surface-container-lowest`. 
*   Typography: `body-lg`.
*   Focus State: The background shifts to `surface-container-high` and the `primary` color appears only in the cursor/caret.

---

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a separator. If two items feel cluttered, increase the gap rather than adding a line.
*   **DO** use `surface-bright` for hover states on dark cards to create a "sheen" effect.
*   **DO** ensure all touch targets are a minimum of 44x44px, but aim for 56x56px for primary call controls.
*   **DO** use asymmetric layouts for profile headers—e.g., left-aligned name with a right-aligned, oversized ghosted icon.

### Don't
*   **DON'T** use pure white (#FFFFFF) for text. Use `on-surface` (#e0e5f6) to avoid eye strain in dark mode.
*   **DON'T** use standard 4px or 8px rounded corners. Stick to the `md` (1.5rem) and above scale to maintain the "Premium" look.
*   **DON'T** use 100% opaque black for overlays. Always use a blurred glass effect to maintain a sense of space.
*   **DON'T** use default system icons at 100% opacity. Use `outline-variant` and let them "glow" into `on-surface` when active.