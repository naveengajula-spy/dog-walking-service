# PROMPTS.md — ENG-11833 (Dog Walking Service Static Landing Page)

Owner: Gajula Naveen (PDIT-INT-1244)
Reporter: Amit Sharma
Workflow: TDD + Iterative Review with Antigravity

## 01. Failing Tests First (TDD)
Draft Vitest unit tests before touching UI markup for ENG-11833. Cover HTML entity escaping on script payloads, empty/null inputs, and verifying `console.log` emits `[Analytics] User interacted with Static Landing Page: ...` on user actions. Keep test helpers exportable from `app.js` without auto-binding DOM in Node.

## 02. Floor-Staff Layout & Monochromatic CSS
Create `index.html` and `styles.css` for a dog walking team replacing spreadsheets. Use semantic landmarks, skip link, keyboard focus rings, labels tied to inputs, and a grayscale palette on 16px/32px spacing steps. No React, Tailwind, Bootstrap, or extra hex colors.

## 03. Search, Slow-3G Feedback & Form Guards
Wire `app.js` for live dog/owner filtering with a brief loading indicator so spotty 3G staff don't see a frozen screen, plus a `"No data found"` empty state. On submit, block missing or bad emails, mark fields with `.invalid` and `aria-invalid`, sanitize text before pushing to state, and fire the analytics log.

## 04. Recovery After Network/Lint Friction
> "That approach caused an error. Let's revert and try a different method."

Used after `npm install` hit `ECONNRESET` and early selector mismatches: keep the client dependency-free, isolate pure helpers for `vitest run`, and avoid inline event handlers or unused imports.

## 05. Pre-PR Edge-Case Audit
Check `index.html`, `styles.css`, and `app.js` against the TRD unhappy paths: empty search, invalid email, XSS string in dog name, tab-only form navigation, and confirm zero hardcoded keys or PII before opening the PR.