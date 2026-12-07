# Project Plan

## 1. Summary

Create and maintain an independently owned website template that can be used as a strong default and adapted without depending on the original template developer to keep shipping updates.

The product is template-first. It is not intended to become a general-purpose website builder, hosted SaaS, or full CMS by default.

## 2. Why build it

The recurring problem is dependency on third-party template maintenance. When a template developer stops updating a project, the owner can be left with an aging foundation, unclear internals, or a difficult migration path.

The project's primary motivation is **control**:
- Control over the code and release schedule.
- Control over design and behavior.
- Control over dependencies and deployment.
- Ability to fix, extend, and maintain the template without waiting for a vendor.
- A clear path to migrate or replace individual parts later.

Owning the source does not eliminate maintenance. It makes maintenance possible and puts the trade-offs in the owner's hands.

## 3. Product direction

### Hybrid template approach

Working interpretation to validate at project restart:

1. **Opinionated foundation:** a complete, attractive default website that works without extensive setup.
2. **Modular customization:** layouts, sections, components, styles, and feature modules are separated cleanly enough to replace or extend.
3. **Configuration for common changes:** common choices should be configurable without editing many files.
4. **Code ownership for advanced changes:** deeper customization remains possible in normal source code; avoid hiding everything behind a proprietary visual builder.

The aim is not to make every detail configurable. Configuration should cover common variations; code should remain clear for exceptional ones.

## 4. Target user

Initial target: the owner/developer who wants to launch and maintain their own content-focused website with control over its appearance and behavior.

Potential future users may include other developers or creators, but distribution, licensing, and multi-user tooling are not part of the first release.

## 5. Product goals

- Be usable as a complete website starter.
- Have a clear, consistent visual identity.
- Make common customization discoverable.
- Keep components and layouts reusable without creating needless abstraction.
- Keep content separate from presentation where practical.
- Make upgrades understandable and safe.
- Document setup, customization, and maintenance.
- Avoid unnecessary paid services and infrastructure where practical.

## 6. Non-goals for the first version

Unless explicitly approved later, do not build:
- A hosted website builder or SaaS platform.
- A drag-and-drop page builder.
- A general-purpose CMS.
- A custom database or user-account system.
- A plugin marketplace or third-party extension ecosystem.
- A complex theme marketplace.
- A universal framework intended to support every website category.
- Automated migrations for arbitrary third-party templates.

## 7. Guiding constraints

- Prefer common, well-supported technologies over novel infrastructure.
- Prefer static or edge-friendly delivery where it fits the site's needs.
- Keep deployment portable and documented.
- Minimize recurring costs and avoid introducing paid services without a clear need.
- Keep the template understandable by one person maintaining it.
- Avoid overengineering for hypothetical future customers.
- Do not make the template depend on Ibnulab Studio. CMS integration is optional and should use a documented boundary.

## 8. Success criteria

The first useful release is successful when:
- A fresh copy can be configured and deployed using the documentation.
- The default site looks complete rather than like a bare scaffold.
- Common changes can be made through a small, documented configuration surface.
- Layouts and components can be changed without untangling unrelated features.
- Content can be added and maintained using a documented workflow.
- A dependency update or small design change can be made and tested by the owner.
- There is a clear upgrade and backup strategy.

## 9. Ownership model

The project should have:
- A single source of truth in version control.
- A documented release/versioning approach.
- Automated checks for formatting, linting, type errors, and builds where appropriate.
- A small set of architectural rules.
- A changelog for meaningful changes.
- A repeatable dependency update process.

The owner remains responsible for maintenance, but should not need to reverse-engineer their own project every time they return to it.
