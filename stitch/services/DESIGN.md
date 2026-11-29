# Design System Strategy: The Architectural Travel Suite

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"Precision Hospitality."** 

In the enterprise travel sector, software must balance the cold efficiency of logistics with the high-touch premium feel of a luxury concierge. We break the "standard SaaS" mold by moving away from rigid, boxed-in layouts in favor of an **Architectural Layering** approach. Instead of using lines to define space, we use volume, tonal shifts, and expansive margins. The result is a UI that feels curated and expansive—less like a spreadsheet, and more like a high-end digital terminal.

### The Signature Aesthetic
*   **Intentional Asymmetry:** Use the 12-column grid as a guide, not a cage. Off-set hero imagery or key data visualizations to create "Editorial Breathing Room."
*   **The "Deep Focus" Layout:** Large headings and generous white space draw the eye to high-value data, while secondary information recedes into the background through lower-contrast typography.

---

## 2. Colors & Surface Philosophy
This system utilizes a monochromatic base punctuated by a high-precision Teal accent.

### Surface Hierarchy & Nesting
We reject the "flat" web. We treat the UI as a series of stacked, physical materials.
*   **Base Layer:** `surface` (#f9f9f9) – The canvas of the application.
*   **The Inset Layer:** Use `surface-container-low` (#f3f3f3) for sidebars or secondary navigation to create an "etched" look.
*   **The Elevated Layer:** Use `surface-container-lowest` (#ffffff) for primary content cards. Placing a white card on a light grey background creates a "soft lift" that feels premium and clean.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. 
*   Boundaries must be defined solely through background color shifts (e.g., a `surface-container-highest` section sitting on a `surface` background).
*   If a visual break is required, use a 32px or 64px vertical gap rather than a horizontal line.

### Signature Textures
While we avoid "flashy" gradients, we utilize **"Tonal Depth"** for CTAs. A button should not be a flat `#333333`. Instead, use a subtle linear gradient from `primary` (#1e1e1e) to `primary_container` (#333333) at a 45-degree angle. This provides a "machined" feel that implies quality and weight.

---

## 3. Typography
We utilize **Inter** for its neutral, neo-grotesque clarity, which reinforces the "Enterprise-Grade" promise.

*   **Display (Large Scale):** Use `display-lg` (3.5rem) with a negative letter-spacing of `-0.02em`. This creates a tight, "editorial" look for landing pages and dashboard summaries.
*   **Headline & Title:** `headline-md` (1.75rem) serves as the primary anchor for data sections. It should always be `on_surface` (#1a1c1c).
*   **Body & Labels:** `body-md` (0.875rem) is the workhorse. For labels and captions, use `label-md` in `on_surface_variant` (#444748) to create a clear hierarchy.

**Typography as Brand:** The extreme contrast between `display-lg` and `body-sm` is what makes the system feel "High-End." Avoid mid-sized text; either go big for impact or small for utility.

---

## 4. Elevation & Depth
We convey hierarchy through **Tonal Layering** and **Atmospheric Perspective**.

*   **The Layering Principle:** Depth is achieved by "stacking." For instance, a flight search module should be a `surface-container-lowest` (#ffffff) card nested within a `surface-container-low` (#f3f3f3) page section.
*   **Ambient Shadows:** For floating elements (Modals, Dropdowns), use an "Atmospheric Shadow":
    *   *Values:* `0px 12px 32px` 
    *   *Color:* `on_surface` at 6% opacity. 
    *   This mimics natural light and avoids the "dirty" look of standard grey shadows.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in a high-density data table), use the `outline_variant` token at **15% opacity**. It should be felt, not seen.
*   **Glassmorphism:** For top navigation bars, use `surface` at 80% opacity with a `backdrop-blur: 20px`. This keeps the user grounded in the content as they scroll.

---

## 5. Components

### Buttons
*   **Primary:** Gradient from `primary` to `primary_container`. Corner radius: `md` (0.75rem).
*   **Secondary:** Ghost style. No background, `primary` text, and a `Ghost Border` (15% opacity `outline_variant`).
*   **Interaction:** On hover, the primary button should shift 2px upwards with an `Ambient Shadow` to indicate "Pressability."

### Cards & Containers
*   **Rule:** Forbid the use of divider lines within cards. 
*   Separate the header from the body using a padding of 24px and a subtle shift in the `on_surface` text weight (Semi-bold to Regular).
*   **Corner Radius:** Consistently use `lg` (1rem/16px) for main containers to soften the "enterprise" feel.

### Input Fields
*   Background should be `surface_container_low`. 
*   No visible border in the "Rest" state. 
*   **Active State:** A 2px "Teal" (`secondary`) underline or left-side accent bar. This keeps the form feeling "open" rather than "boxed."

### Contextual Travel Components
*   **Timeline Trackers:** For itinerary views, use a `secondary` (Teal) vertical line, but keep it ultra-thin (1px) and use `secondary_container` for the node points to create a "glowing" effect on the neutral background.

---

## 6. Do's and Don'ts

### Do
*   **Do** use extreme white space. If you think there is enough space, add 16px more.
*   **Do** use "Surface Tones" to group related content.
*   **Do** use `secondary` (Teal) sparingly. It should be a beacon for action, not a decorative element.
*   **Do** ensure all line icons have a consistent 1.5px or 2px stroke weight.

### Don't
*   **Don't** use 100% black (#000000). Use `primary` (#1e1e1e) for deep blacks to maintain a premium "ink" look.
*   **Don't** use standard "Drop Shadows." If it looks like a default Photoshop shadow, delete it.
*   **Don't** use "Card-in-Card" layouts with borders. Use nested tonal shifts instead.
*   **Don't** use playful illustrations. If imagery is needed, use high-quality, desaturated architectural or travel photography.