# Design Principles

## 1. Design goal

The template should look intentional and complete out of the box, while remaining easy to reshape. It should not feel like a generic starter theme or a collection of unrelated UI components.

## 2. Principles

### Clear visual hierarchy
Readers should understand what matters first. Use typography, spacing, contrast, and composition before adding decorative effects.

### Consistency without sameness
Shared patterns should feel related, but different page types should be allowed to serve different purposes.

### Readability first
Long-form content must be comfortable to read on desktop and mobile. Line length, font size, line height, heading rhythm, code blocks, and media spacing matter.

### Responsive by design
Mobile should be designed as a first-class layout, not treated as a shrunken desktop view.

### Accessible defaults
Use semantic HTML, visible focus states, keyboard-operable controls, adequate contrast, meaningful labels, and reduced-motion support.

### Customizable, not endlessly configurable
Expose common design choices through tokens and configuration. Keep unusual layout decisions in code rather than creating dozens of switches.

### Motion with purpose
Animation should communicate state or add restrained polish. It must not interfere with reading or accessibility.

## 3. Design system baseline

Establish tokens for:
- color roles: background, surface, text, muted text, border, accent, success, warning, danger;
- typography: font families, scale, weights, line heights;
- spacing scale;
- container widths and reading measure;
- breakpoints;
- border radius and shadow levels;
- focus ring;
- motion duration and easing.

Token names should describe purpose, not a particular theme. Light and dark themes, if supported, should provide values for the same semantic roles.

## 4. Component quality bar

A reusable component should have:
- one clear responsibility;
- predictable inputs;
- sensible defaults;
- responsive behavior;
- accessible markup;
- documented customization points;
- no hidden dependency on unrelated page state.

## 5. Visual references

When development begins, create a small reference board with:
- 2–3 visual directions;
- typography examples;
- color and surface direction;
- desktop and mobile page compositions;
- examples of content-heavy pages.

Do not copy a reference site wholesale. Use references to communicate qualities and constraints.
