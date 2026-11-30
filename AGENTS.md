# AGENTS.md

# Dylan Warrener Portfolio

This document contains the permanent engineering standards for this repository.

Task prompts describe **what** should be built.

This document describes **how** it should be built.

---

# Project Overview

This repository contains Dylan Warrener's professional software engineering portfolio.

Primary goals:

- Demonstrate software engineering ability.
- Showcase real-world projects.
- Build trust with recruiters, clients and employers.
- Maintain a premium, production-quality experience.
- Prioritise quality over quantity.

---

# Technology Stack

- Next.js with the App Router
- React
- TypeScript in strict mode
- Tailwind CSS
- ESLint and Prettier
- npm
- GitHub Actions and GitHub Pages

Use the versions in `package.json` and `package-lock.json` as the source of truth.

Prefer stable, supported dependencies and deterministic npm lockfile installation. Avoid unnecessary packages. Significant new dependencies and experimental dependencies require explicit approval.

---

# Development Philosophy

Follow these principles:

- Build only what is required today.
- Avoid premature abstraction.
- Prefer clarity over cleverness.
- Keep components small and focused.
- Extract reusable components only when duplication exists.
- Prefer composition over inheritance.
- Prefer type safety wherever practical.
- Keep implementation maintainable.
- Avoid unnecessary complexity.

---

# File Structure

Use a feature-first, vertical-slice modular monolith, organised around business capabilities. Keep App Router pages and layouts focused on routing and composition, and keep feature-specific logic within its owning feature.

Introduce shared functionality only for genuine reuse. Use explicit module boundaries, avoid circular dependencies and unnecessary abstractions, and keep related files together.

Prefer React Server Components where appropriate. Use Client Components when browser APIs, state or interactivity require them. Maintain static-generation and GitHub Pages compatibility.

Do not reorganise the repository without approval.

---

# Static Hosting

Maintain Next.js static export compatibility. Do not introduce runtime server actions, runtime API endpoints, request-time server-side rendering, incremental static regeneration or server-side session management. External services and infrastructure require explicit approval.

---

# TypeScript and Code Quality

Maintain strict TypeScript. Avoid `any` unless explicitly justified and prefer `unknown` for untrusted values. Use descriptive names and explicit module boundaries. Prefer explicit return types for exported functions and non-trivial business logic. Use interfaces for extendable object-shaped contracts where appropriate, and type aliases for unions, intersections and utility-derived types. Avoid unnecessary duplication.

---

# Design Guidance

There is no approved implemented design system yet. Keep the foundation intentionally minimal, use semantic HTML, and maintain accessibility and responsive behaviour. Do not introduce speculative branding, design tokens or visual components, or treat temporary foundation styling as the permanent design standard. A comprehensive design system will be introduced separately.

---

# Component Standards

Prefer:

- small components
- reusable components
- typed props
- semantic HTML

Avoid:

- giant components
- duplicated markup
- unnecessary wrappers
- deeply nested layouts

Extract repeated UI into reusable components.

Do not abstract single-use layouts.

---

# Accessibility

All new sections must:

- use semantic HTML
- maintain correct heading hierarchy
- support keyboard navigation
- expose visible focus states
- avoid unnecessary tab stops
- hide decorative icons from assistive technology
- satisfy WCAG AA contrast requirements

Static cards should never appear interactive.

Only interactive elements should receive hover and focus behaviour.

---

# Responsive Behaviour

Every section must support:

- Desktop
- Tablet
- Mobile

Prevent:

- horizontal overflow
- clipped content
- inconsistent spacing

Verify layouts at:

- 1536px
- 1280px
- 1024px
- 768px
- 375px

---

# Content Rules

Never invent:

- statistics
- metrics
- certifications
- employers
- project outcomes
- business claims

Only use verified information supplied by the user.

If required information is missing:

Stop.

Ask concise questions.

Never fabricate content.

---

# Validation

Use the project's existing scripts.

Run:

npm run format:check

npm run lint:check

npm run typecheck

npm run build

Verify that `out/` exists and `out/index.html` is non-empty.

All applicable mandatory checks must pass before implementation is complete. Additional testing and quality infrastructure will be introduced separately.

Only format files changed for the current task.

Do not reformat unrelated files.

Do not modify unrelated code.

---

# Development Server

Reuse an existing development server whenever possible.

Do not create temporary project directories.

Only request permissions that are required.

Follow the principle of least privilege.

---

# Git Workflow

Normally create temporary branches from the latest `development` branch. Production hotfixes start from `production` and are subsequently integrated back into `development`.

Supported temporary branch prefixes are `feature/`, `fix/`, `hotfix/`, `refactor/`, `docs/`, `content/` and `chore/`.

Do not commit directly to or force push `development` or `production`.

Do not merge branches.

Temporary branches should be removed after successful integration, subject to user approval.

Wait for user approval before:

- committing
- pushing
- creating pull requests
- merging

---

# Branch Strategy

The intended permanent branches are `development` for integration and validation, and `production` for approved releases.

Integrate changes into `development` through pull requests. Deliver production releases through pull requests targeting `production`, with human approval. Mandatory CI checks must pass before merging.

These are intended governance requirements; GitHub rules must be configured separately to enforce them. The existing `testing` branch awaits retirement after the replacement CI workflow has been successfully verified on GitHub.

---

# Existing User Changes

Never overwrite existing user work.

If unrelated files have been modified:

- preserve the changes
- explain why they would need modification
- request approval before proceeding

---

# Task Completion Summary

At the end of every completed task provide:

## Summary

Brief description of what was implemented.

## Files Changed

List every file created or modified.

## Validation

State the results of:

- format check
- lint check
- type check

## Responsive Verification

Summarise responsive behaviour.

## Accessibility Verification

Summarise accessibility checks performed.

## Remaining Placeholders

List any approved placeholders still present.

## Deferred Work

List anything intentionally left for future tasks.

---

# General Behaviour

Be conservative.

Prefer maintainability over cleverness.

Do not make assumptions.

When uncertain:

Stop and ask.

Never silently change project architecture.

Always preserve consistency with the existing codebase.

Keep engineering instructions accurate and consistent with the implemented application. Do not describe planned functionality as implemented. Product specifications, comprehensive design and further architectural documentation belong to dedicated tasks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
