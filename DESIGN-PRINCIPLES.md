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

## 5. Initial visual direction

The leading direction for Ibnulab is **warm, personal, and journal-like**.

Core qualities:
- warm off-white or paper-like backgrounds with subtle texture;
- expressive handwritten or script-style display typography used selectively for the homepage introduction;
- calm, natural imagery and restrained decorative details;
- approachable, editorial post previews that make writing feel central;
- generous but controlled spacing, with a clear reading hierarchy.

### Homepage hero constraint

Keep the introductory hero compact rather than making it a full-screen or oversized feature. Preserve the handwritten headline and warm imagery, but reduce the hero's vertical footprint by roughly 30–40% from the initial exploration. On a typical desktop viewport, visitors should be able to see the introduction and at least the beginning of the recent-posts section without scrolling.

The hero should establish personality, not compete with the content. Revisit the exact dimensions during responsive layout design and implementation.

## 6. Visual references

The selected direction is an initial design decision, not a pixel-perfect specification. Before implementation, refine it with:
- desktop and mobile homepage compositions;
- typography and font pairing examples;
- color and surface tokens;
- post-card and article-page layouts;
- examples of content-heavy pages.

Do not copy a reference site wholesale. Use references to communicate qualities and constraints.
