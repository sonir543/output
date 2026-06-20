PIXEL-PERFECT HTML PAGES — Dev_Specs_UI
"Maintain Role Level Access Control" screen
=================================================================

HOW TO RUN
-----------------------------------------------------------------
1. No build step and no installation is required.
2. Open output/index.html directly in any modern browser
   (Chrome, Edge, Firefox, Safari).
3. An internet connection will load the embedded Google Font
   ("Inter"); the page falls back cleanly to the system font
   stack (Segoe UI / Roboto / Helvetica / Arial) if offline, so
   the layout and all interactions work with or without network
   access.

FOLDER STRUCTURE
-----------------------------------------------------------------
output/
  index.html         Page markup
  css/styles.css      All styling (tokens, grid, components, breakpoints)
  js/app.js           All behaviour (chip select, search/clear, filter toggle)
  assets/illustration.svg   Decorative banner graphic from the visual design

FRAMEWORK / APPROACH
-----------------------------------------------------------------
Plain HTML5 + CSS3 + vanilla JavaScript (no front-end framework).
Chosen deliberately for this brief:
  - The screen is a single, self-contained admin form + data table,
    which doesn't warrant the overhead of a framework/build step.
  - It removes any dependency on a bundler or "node_modules", which
    keeps the deliverable runnable immediately, exactly as supplied,
    on any machine/browser — important since assessment review
    environments are not guaranteed to have network access for CDN
    libraries to load. Every interactive component below is
    therefore hand-built in dependency-free JS rather than pulled
    in from an external library, so functionality never silently
    breaks if a CDN request fails.

GRID SYSTEM
-----------------------------------------------------------------
A custom 12-column CSS Grid (`.form-grid`) drives the Search
Criteria layout, matching the common "Bootstrap-style" 12-col
convention so spans are easy to reason about:
  - Role / Access Control Type / Case Category / Case Sub-category
    each take `grid-column: span 4` on desktop (3 fields per row,
    matching the supplied screenshot).
  - Spacing scale is 4px-based (4/8/12/16/24/32/48) exposed as CSS
    custom properties for consistent rhythm across the page.

BREAKPOINTS & CONTENT REFLOW DECISION
-----------------------------------------------------------------
  - >=1200px (desktop): full 3-field-per-row form; data table at
    full width.
  - 768–1199px (tablet): form fields drop from `span 4` to `span 6`
    (2 per row). The icon-only sidebar needs no change since it is
    already minimal-width.
  - <768px (mobile): chosen as the primary reflow point because
    below it there is no longer enough horizontal room to keep a
    3- or 2-column form and a 6-column data table readable at once.
    At this point:
      * the sidebar switches from a vertical icon rail to a
        horizontal, scrollable icon strip docked above the content,
        preserving one-handed reachability on a phone;
      * form fields stack to a single column (`span 12`) so labels
        and inputs stay full-width and legible;
      * the data table keeps its natural column widths and scrolls
        horizontally inside `.table-scroll`, with the first column
        pinned via `position: sticky` so a row's category stays in
        view while scanning the remaining fields — this preserves
        the table's information density instead of collapsing it
        into stacked "cards", which would make the masking-preview
        columns harder to compare row-to-row.
  - <480px: minor type-scale and illustration-size reduction only;
    no structural reflow beyond the 768px breakpoint is needed.

FONT & ICON EMBEDDING
-----------------------------------------------------------------
  - Font: "Inter" embedded via Google Fonts `<link>` (weights 400/
    500/600/700), with a full system-font fallback stack defined in
    the `--font-ui` CSS variable, so typography stays consistent
    online and degrades gracefully offline.
  - Icons: a single inline SVG `<symbol>` sprite at the top of
    index.html (search, bell, user, chevron, grid, monitor, plus,
    chat, caret, close, eye, edit, filter, home, doc). Referenced
    everywhere via `<use href="#icon-name">`. This avoids an icon
    font/CDN dependency entirely while keeping icons crisp at any
    size and easily recolourable via `currentColor`.

INTERACTIONS / SMART TRANSITIONS (js/app.js)
-----------------------------------------------------------------
  - Case Category / Case Sub-category are built as a reusable chip
    multi-select component: clicking the field opens a checkbox
    menu; checking/unchecking an item adds/removes a pill chip;
    each chip has its own "x" to remove it directly, matching the
    supplied design exactly (NRI x, Corporate x, etc.).
  - Search performs native HTML5 validation on the required fields
    (Role, Access Control Type) before smoothly revealing the
    "Access Controls" results panel (fade/slide-in transition).
  - Clear resets the form and re-hides the results panel.
  - Table rows reveal/highlight their View and Edit row actions on
    hover (priority requirement: "row hover actions"), with a soft
    background highlight on the hovered row.
  - The funnel icon in the table header is a collapsible-filters
    toggle (priority requirement: "collapsable filters"),
    implemented with an `aria-expanded` state for accessibility.

STANDARDS / CODING CONVENTIONS
-----------------------------------------------------------------
  - BEM-flavoured class naming (`.chip-field__menu`,
    `.results-panel__title`, etc.) for predictable, collision-free
    CSS.
  - Semantic HTML throughout: <header>, <nav>, <main>, <table> with
    proper <thead>/<tbody>, <label for>, aria-labels on icon-only
    buttons, aria-current on the active breadcrumb/nav item.
  - Visible keyboard focus states and `prefers-reduced-motion`
    support included as a baseline accessibility floor.
  - CSS organised by section (tokens → reset → topbar → sidebar →
    main/panels → form/chips → table → responsive) with a single
    responsive section at the end to avoid specificity fights
    between base and breakpoint rules.

DATA USED
-----------------------------------------------------------------
All field labels, chip values, and table rows (NRI/Address Update/
Address/Aadhaar Number/Account Number/Related Party, Corporate/
Stop Check/Name/DOB/Aadhar Number/Phone Number, all "No Access" /
masked preview values) are reproduced exactly as shown in the
supplied screenshot.
