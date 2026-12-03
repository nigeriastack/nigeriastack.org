/**
 * NigeriaStack v3.0 — Shared W3C DTCG Swiss-Blueprint Artboard Shell
 * Enforces:
 * - Zero hardcoded hex/rgb/hsl literals outside :root (Gate NS-G5)
 * - Homepage-Footer-Only Demarcation Rule (VETO-05)
 * - Balanced 4-Column Architectural Footer
 * - WCAG 2.2 AA/AAA contrast, forced-colors, prefers-reduced-motion, 320px zero-overflow reflow
 */
import fs from "node:fs";
import path from "node:path";

export function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function extractRootBlock(tokensCssPath) {
  const raw = fs.readFileSync(tokensCssPath, "utf8");
  const match = raw.match(/:root\s*\{[\s\S]*?\n\}/);
  if (!match) {
    throw new Error(`Could not locate :root block in ${tokensCssPath}`);
  }
  return match[0];
}

export function buildSharedCss(rootBlock) {
  return `${rootBlock}

*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }

html {
  scroll-behavior: smooth;
  color-scheme: light;
}

body {
  margin: var(--ns-primitive-space-0);
  background-color: var(--ns-surface-canvas);
  color: var(--ns-text-primary);
  font-family: var(--ns-font-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

h1, h2, h3, h4 {
  font-family: var(--ns-font-heading);
  color: var(--ns-text-primary);
  line-height: 1.2;
  margin: 0 0 var(--ns-primitive-space-3);
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
}
h1 { font-size: clamp(1.65rem, 3.2vw, 2.55rem); font-weight: 700; }
h2 { font-size: clamp(1.25rem, 2.1vw, 1.65rem); font-weight: 600; }
h3 { font-size: clamp(1.05rem, 1.5vw, 1.22rem); font-weight: 600; }

p {
  margin: 0 0 var(--ns-primitive-space-4);
  max-width: var(--ns-reading-measure);
  overflow-wrap: anywhere;
}

a {
  color: var(--ns-action-primary-bg);
  text-underline-offset: 0.22em;
  text-decoration-thickness: 1px;
  overflow-wrap: anywhere;
}
a:hover {
  color: var(--ns-action-primary-hover-bg);
  text-decoration-thickness: 2px;
}

code, pre, .ns-mono {
  font-family: var(--ns-font-code);
  font-variant-numeric: tabular-nums;
}
code {
  font-size: 0.88em;
  background: var(--ns-surface-well);
  padding: 1px 5px;
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  border-radius: var(--ns-primitive-radius-technical);
  overflow-wrap: anywhere;
}

:focus-visible {
  outline: var(--ns-primitive-border-focus) solid var(--ns-border-focus);
  outline-offset: 2px;
}

.ns-frame {
  width: min(100% - var(--ns-gutter) * 2, var(--ns-layout-max-width));
  margin-inline: auto;
  min-width: 0;
}

/* SKIP LINK */
.ns-skip {
  position: absolute;
  left: var(--ns-primitive-space-4);
  top: -120px;
  z-index: 100;
  display: inline-flex;
  align-items: center;
  min-height: var(--ns-touch-target-min);
  padding: 0 var(--ns-primitive-space-4);
  background: var(--ns-surface-terminal);
  color: var(--ns-text-on-terminal);
  font-weight: 600;
  text-decoration: none;
  border: var(--ns-primitive-border-structural) solid var(--ns-border-structural);
}
.ns-skip:focus { top: var(--ns-primitive-space-3); }

/* ARTBOARD TEMPLATE SWITCHER (Discreet, Accessible Swiss Engineering Strip) */
.ns-artboard-bar {
  background: var(--ns-surface-terminal);
  color: var(--ns-text-on-terminal);
  border-bottom: var(--ns-primitive-border-hairline) solid var(--ns-border-terminal);
  font-size: 0.84rem;
}
.ns-artboard-bar-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ns-primitive-space-2);
  padding-block: var(--ns-primitive-space-2);
}
.ns-artboard-label {
  font-family: var(--ns-font-code);
  color: var(--ns-text-on-terminal-muted);
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.ns-artboard-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ns-primitive-space-2);
}
.ns-artboard-tab {
  min-height: var(--ns-touch-target-min);
  padding: 0 var(--ns-primitive-space-3);
  background: var(--ns-surface-terminal-elevated);
  color: var(--ns-text-on-terminal);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-terminal);
  border-radius: var(--ns-primitive-radius-technical);
  font-family: var(--ns-font-body);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}
.ns-artboard-tab[aria-pressed="true"] {
  background: var(--ns-action-primary-bg);
  color: var(--ns-text-on-primary);
  border-color: var(--ns-text-on-terminal);
}

/* CLEAN GLOBAL HEADER (Zero Top Demarcation Strip) */
.ns-site-header {
  background: var(--ns-surface-panel);
  border-bottom: var(--ns-primitive-border-structural) solid var(--ns-border-structural);
  position: sticky;
  top: 0;
  z-index: 40;
}
.ns-header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ns-primitive-space-3);
  padding-block: var(--ns-primitive-space-3);
}
.ns-wordmark {
  display: inline-flex;
  align-items: center;
  gap: var(--ns-primitive-space-3);
  min-height: var(--ns-touch-target-min);
  color: var(--ns-text-primary);
  text-decoration: none;
  font-family: var(--ns-font-body);
  font-size: 1.15rem;
  letter-spacing: -0.02em;
}
.ns-stack-symbol {
  display: inline-flex;
  flex-direction: column;
  gap: 3px;
  width: 22px;
}
.ns-stack-symbol i {
  display: block;
  height: 4px;
  background: var(--ns-border-structural);
}
.ns-stack-symbol i:nth-child(2) {
  background: var(--ns-brand-accent);
  width: 17px;
}
.ns-nav-toggle {
  display: none;
  min-height: var(--ns-touch-target-min);
  padding: 0 var(--ns-primitive-space-3);
  background: var(--ns-surface-panel);
  color: var(--ns-text-primary);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  border-radius: var(--ns-primitive-radius-technical);
  font-family: var(--ns-font-body);
  font-size: 0.94rem;
  font-weight: 600;
  cursor: pointer;
}
.ns-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ns-primitive-space-1);
}
.ns-nav a {
  display: inline-flex;
  align-items: center;
  min-height: var(--ns-touch-target-min);
  padding: 0 var(--ns-primitive-space-3);
  color: var(--ns-text-primary);
  text-decoration: none;
  font-size: 0.94rem;
  font-weight: 500;
  border-bottom: 3px solid transparent;
}
.ns-nav a:hover {
  color: var(--ns-action-primary-bg);
  border-bottom-color: var(--ns-border-grid-hairline);
}
.ns-nav a[aria-current="page"] {
  color: var(--ns-action-primary-bg);
  font-weight: 700;
  border-bottom-color: var(--ns-brand-accent);
}
.ns-nav a.ns-nav-search {
  margin-left: var(--ns-primitive-space-2);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  border-radius: var(--ns-primitive-radius-technical);
  background: var(--ns-surface-well);
  gap: var(--ns-primitive-space-2);
  font-weight: 600;
}
.ns-kbd {
  display: inline-block;
  padding: 1px 6px;
  font-family: var(--ns-font-code);
  font-size: 0.78rem;
  background: var(--ns-surface-panel);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  border-radius: var(--ns-primitive-radius-technical);
}

/* BREADCRUMB & PAGE HEADER */
.ns-breadcrumb {
  padding-block: var(--ns-primitive-space-3);
  border-bottom: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  background: var(--ns-surface-panel);
  font-size: 0.88rem;
  color: var(--ns-text-secondary);
}
.ns-breadcrumb ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--ns-primitive-space-2);
}
.ns-breadcrumb li + li::before {
  content: "/";
  margin-right: var(--ns-primitive-space-2);
  color: var(--ns-border-control);
}

/* BANDS & SWISS GRIDS */
.ns-band {
  padding-block: clamp(28px, 4vw, 52px);
  border-bottom: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
}
.ns-band-panel { background: var(--ns-surface-panel); }
.ns-band-well { background: var(--ns-surface-well); }

.ns-eyebrow {
  font-family: var(--ns-font-code);
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ns-action-primary-bg);
  margin-bottom: var(--ns-primitive-space-2);
  display: block;
}
.ns-lead {
  font-size: clamp(1rem, 1.35vw, 1.14rem);
  color: var(--ns-text-secondary);
  max-width: var(--ns-reading-measure);
}

.ns-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ns-primitive-space-6);
}
.ns-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--ns-primitive-space-5);
}
.ns-grid-editorial {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--ns-primitive-space-8);
  align-items: start;
}
.ns-grid-split {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: var(--ns-primitive-space-6);
  align-items: start;
}

/* CARDS, CALLOUTS, BADGES & TECHNICAL DRAWERS */
.ns-card {
  background: var(--ns-surface-panel);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  border-top: var(--ns-primitive-border-structural) solid var(--ns-border-structural);
  padding: var(--ns-primitive-space-5);
  min-width: 0;
}
.ns-card-accent {
  border-top: var(--ns-primitive-border-accent) solid var(--ns-brand-accent);
}
.ns-callout {
  background: var(--ns-surface-well);
  border-left: var(--ns-primitive-border-accent) solid var(--ns-action-primary-bg);
  padding: var(--ns-primitive-space-4) var(--ns-primitive-space-5);
  margin-block: var(--ns-primitive-space-4);
}
.ns-callout-warn {
  background: var(--ns-status-draft-bg);
  border-left: var(--ns-primitive-border-accent) solid var(--ns-status-draft-border);
  color: var(--ns-status-draft-ink);
  padding: var(--ns-primitive-space-4);
  margin-block: var(--ns-primitive-space-4);
}
.ns-callout-error {
  background: var(--ns-status-failed-bg);
  border: var(--ns-primitive-border-hairline) solid var(--ns-status-failed-border);
  border-left: var(--ns-primitive-border-accent) solid var(--ns-status-failed-border);
  color: var(--ns-status-failed-ink);
  padding: var(--ns-primitive-space-4);
  margin-block: var(--ns-primitive-space-4);
}
.ns-callout-pass {
  background: var(--ns-status-ratified-bg);
  border: var(--ns-primitive-border-hairline) solid var(--ns-status-ratified-border);
  border-left: var(--ns-primitive-border-accent) solid var(--ns-status-ratified-border);
  color: var(--ns-status-ratified-ink);
  padding: var(--ns-primitive-space-4);
  margin-block: var(--ns-primitive-space-4);
}

.ns-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  font-family: var(--ns-font-code);
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: var(--ns-primitive-radius-badge);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  background: var(--ns-surface-well);
  color: var(--ns-text-primary);
  max-width: 100%;
  white-space: normal;
  overflow-wrap: break-word;
}
.ns-badge-live {
  background: var(--ns-status-ratified-bg);
  color: var(--ns-status-ratified-ink);
  border-color: var(--ns-status-ratified-border);
}
.ns-badge-pilot {
  background: var(--ns-status-draft-bg);
  color: var(--ns-status-draft-ink);
  border-color: var(--ns-status-draft-border);
}
.ns-badge-paper {
  background: var(--ns-status-restricted-bg);
  color: var(--ns-status-restricted-ink);
  border-color: var(--ns-status-restricted-border);
}
.ns-badge-unassessed {
  background: var(--ns-surface-well);
  color: var(--ns-text-secondary);
  border-color: var(--ns-border-control);
}

/* TECHNICAL DRAWER (Encapsulates raw IND/MECH/BB/ULID codes per AGENTS.md) */
details.ns-tech-drawer {
  margin-top: var(--ns-primitive-space-5);
  background: var(--ns-surface-well);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  border-radius: var(--ns-primitive-radius-technical);
}
details.ns-tech-drawer summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--ns-touch-target-min);
  padding: var(--ns-primitive-space-2) var(--ns-primitive-space-4);
  font-family: var(--ns-font-code);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--ns-text-primary);
  cursor: pointer;
}
details.ns-tech-drawer .ns-tech-drawer-body {
  padding: var(--ns-primitive-space-4);
  border-top: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  font-family: var(--ns-font-code);
  font-size: 0.84rem;
  overflow-wrap: anywhere;
}

/* BUTTONS & FORM CONTROLS (>=48px on forms, 16px font preventing iOS auto-zoom) */
.ns-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ns-primitive-space-2);
  min-height: var(--ns-touch-target-form);
  padding: 0 var(--ns-primitive-space-5);
  font-family: var(--ns-font-body);
  font-size: 0.96rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--ns-primitive-radius-technical);
  cursor: pointer;
  border: var(--ns-primitive-border-structural) solid transparent;
}
.ns-btn-primary {
  background: var(--ns-action-primary-bg);
  color: var(--ns-text-on-primary);
  border-color: var(--ns-action-primary-bg);
}
.ns-btn-primary:hover {
  background: var(--ns-action-primary-hover-bg);
  border-color: var(--ns-action-primary-hover-bg);
  color: var(--ns-text-on-primary);
}
.ns-btn-secondary {
  background: var(--ns-surface-panel);
  color: var(--ns-text-primary);
  border-color: var(--ns-border-control);
}
.ns-btn-secondary:hover {
  background: var(--ns-surface-well);
  color: var(--ns-text-primary);
}
.ns-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ns-primitive-space-3);
  margin-block: var(--ns-primitive-space-4);
}

.ns-field {
  margin-bottom: var(--ns-primitive-space-4);
}
.ns-field label, .ns-field legend {
  display: block;
  font-weight: 600;
  margin-bottom: var(--ns-primitive-space-1);
  color: var(--ns-text-primary);
}
.ns-helper {
  font-size: 0.88rem;
  color: var(--ns-text-secondary);
  margin: var(--ns-primitive-space-1) 0 var(--ns-primitive-space-2);
}
.ns-input, .ns-select, .ns-textarea {
  width: 100%;
  min-height: var(--ns-touch-target-form);
  padding: 10px 12px;
  font-family: var(--ns-font-body);
  font-size: 16px;
  color: var(--ns-text-primary);
  background: var(--ns-surface-panel);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  border-radius: var(--ns-primitive-radius-technical);
}
.ns-textarea {
  min-height: 120px;
  resize: vertical;
  line-height: 1.5;
}
.ns-fieldset {
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  padding: var(--ns-primitive-space-3) var(--ns-primitive-space-4);
  margin: 0 0 var(--ns-primitive-space-4);
}
.ns-radio-row {
  display: flex;
  align-items: center;
  gap: var(--ns-primitive-space-3);
  min-height: var(--ns-touch-target-form);
  cursor: pointer;
}
.ns-radio-row input[type="radio"] {
  width: 20px;
  height: 20px;
  min-height: 20px;
  accent-color: var(--ns-action-primary-bg);
}

/* TABLES (Accessible, Overflow-Safe at 320px) */
.ns-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  background: var(--ns-surface-panel);
  margin-block: var(--ns-primitive-space-4);
}
table.ns-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.94rem;
}
table.ns-table th, table.ns-table td {
  padding: var(--ns-primitive-space-3) var(--ns-primitive-space-4);
  text-align: left;
  vertical-align: top;
  border-bottom: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  overflow-wrap: break-word;
}
table.ns-table thead th {
  background: var(--ns-surface-well);
  font-weight: 700;
  color: var(--ns-text-primary);
  border-bottom: var(--ns-primitive-border-structural) solid var(--ns-border-structural);
}

/* DARK-MODE TECHNICAL INSPECTOR & USSD TERMINAL */
.ns-terminal {
  background: var(--ns-surface-terminal);
  color: var(--ns-text-on-terminal);
  border: var(--ns-primitive-border-structural) solid var(--ns-border-structural);
  border-radius: var(--ns-primitive-radius-technical);
  overflow: hidden;
  min-width: 0;
}
.ns-terminal-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ns-primitive-space-2);
  padding: var(--ns-primitive-space-2) var(--ns-primitive-space-4);
  background: var(--ns-surface-terminal-elevated);
  border-bottom: var(--ns-primitive-border-hairline) solid var(--ns-border-terminal);
}
.ns-terminal-title {
  font-family: var(--ns-font-code);
  font-size: 0.82rem;
  color: var(--ns-text-on-terminal-accent);
  font-weight: 600;
}
.ns-terminal pre {
  margin: 0;
  padding: var(--ns-primitive-space-4);
  overflow-x: auto;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--ns-text-on-terminal);
  white-space: pre-wrap;
  word-break: break-word;
}
.ns-terminal pre code {
  background: transparent;
  border: 0;
  padding: 0;
  color: inherit;
  font-size: inherit;
}

/* FILTER TABS & CHIPS */
.ns-tabbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ns-primitive-space-2);
  margin-block: var(--ns-primitive-space-3);
}
.ns-tab {
  min-height: var(--ns-touch-target-min);
  padding: 0 var(--ns-primitive-space-3);
  background: var(--ns-surface-panel);
  color: var(--ns-text-primary);
  border: var(--ns-primitive-border-hairline) solid var(--ns-border-control);
  border-radius: var(--ns-primitive-radius-technical);
  font-family: var(--ns-font-body);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}
.ns-tab[aria-selected="true"], .ns-tab[aria-pressed="true"] {
  background: var(--ns-action-primary-bg);
  color: var(--ns-text-on-primary);
  border-color: var(--ns-action-primary-bg);
}

/* BALANCED 4-COLUMN ARCHITECTURAL FOOTER */
.ns-site-footer {
  background: var(--ns-surface-panel);
  border-top: var(--ns-primitive-border-structural) solid var(--ns-border-structural);
  padding-top: var(--ns-primitive-space-10);
  padding-bottom: var(--ns-primitive-space-8);
}
.ns-footer-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--ns-primitive-space-6);
}
.ns-footer-col h2 {
  font-family: var(--ns-font-code);
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--ns-text-secondary);
  margin-bottom: var(--ns-primitive-space-3);
}
.ns-footer-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.ns-footer-col li {
  margin-bottom: var(--ns-primitive-space-2);
}
.ns-footer-col a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: var(--ns-text-primary);
  text-decoration: none;
  font-size: 0.92rem;
}
.ns-footer-col a:hover {
  color: var(--ns-action-primary-bg);
  text-decoration: underline;
}
.ns-home-demarcation {
  margin-top: var(--ns-primitive-space-8);
  padding: var(--ns-primitive-space-4);
  background: var(--ns-surface-well);
  border-top: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  border-left: var(--ns-primitive-border-accent) solid var(--ns-brand-accent);
  font-size: 0.9rem;
  color: var(--ns-text-secondary);
}
.ns-footer-meta {
  margin-top: var(--ns-primitive-space-6);
  padding-top: var(--ns-primitive-space-4);
  border-top: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--ns-primitive-space-3);
  font-size: 0.85rem;
  color: var(--ns-text-secondary);
}

/* RESPONSIVE BREAKPOINTS (768px Tablet, 390px Mobile, 320px 400% Zoom) */
@media (max-width: 960px) {
  .ns-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ns-grid-editorial, .ns-grid-split { grid-template-columns: minmax(0, 1fr); }
  .ns-footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 768px) {
  .ns-nav-toggle { display: inline-flex; align-items: center; }
  .ns-nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    padding-top: var(--ns-primitive-space-2);
    border-top: var(--ns-primitive-border-hairline) solid var(--ns-border-grid-hairline);
  }
  .ns-nav.is-open { display: flex; }
  .ns-nav a.ns-nav-search { margin-left: 0; }
  .ns-grid-2, .ns-grid-3 { grid-template-columns: minmax(0, 1fr); }
}

@media (max-width: 480px) {
  .ns-footer-grid { grid-template-columns: minmax(0, 1fr); }
  .ns-btn { width: 100%; }
  .ns-desktop-only-tabs { display: none; }
  .ns-mobile-only-select { display: block; }
}
@media (min-width: 481px) {
  .ns-mobile-only-select { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

@media (forced-colors: active) {
  .ns-home-demarcation,
  .ns-card,
  .ns-badge,
  .ns-tech-drawer,
  .ns-terminal,
  button,
  select,
  input,
  textarea,
  table,
  th,
  td {
    forced-color-adjust: auto;
    border: 1px solid CanvasText !important;
  }
  :focus-visible {
    outline: 3px solid Highlight !important;
  }
}`;
}

export function renderHeader(activeNav) {
  const navItems = [
    { key: "sectors", label: "Industries", href: "/sectors" },
    { key: "protocols", label: "Protocols", href: "/protocols" },
    { key: "rfcs", label: "RFCs", href: "/rfcs" },
    { key: "conformance", label: "Conformance", href: "/conformance" },
    { key: "atlas", label: "Atlas", href: "/atlas" },
    { key: "governance", label: "Governance", href: "/governance" },
  ];
  return `<header class="ns-site-header">
  <div class="ns-frame ns-header-inner">
    <a class="ns-wordmark" href="/" aria-label="NigeriaStack home">
      <span class="ns-stack-symbol" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>Nigeria<strong>Stack</strong></span>
    </a>
    <button type="button" class="ns-nav-toggle" aria-expanded="false" aria-controls="ns-primary-nav" id="ns-menu-btn">Menu</button>
    <nav class="ns-nav" id="ns-primary-nav" aria-label="Primary">
      ${navItems
        .map(
          (n) =>
            `<a href="${n.href}"${activeNav === n.key ? ' aria-current="page"' : ""}>${n.label}</a>`
        )
        .join("\n      ")}
      <a class="ns-nav-search" href="/search"${activeNav === "search" ? ' aria-current="page"' : ""}>Search registry <span class="ns-kbd" aria-hidden="true">/</span></a>
    </nav>
  </div>
</header>`;
}

export function renderFooter({ includeHomepageDemarcation = false, footerDemarcationId = "" } = {}) {
  const demarcationHtml = includeHomepageDemarcation
    ? `<div class="ns-home-demarcation" data-slot-id="home-footer-demarcation"${footerDemarcationId ? ` id="${footerDemarcationId}"` : ""}>
      Independent open specification &amp; conformance commons (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0-1.0</a>) &middot; Not a federal regulator or payment switch &middot; <a href="/governance#charter">Charter</a> &middot; Attributed to <a href="https://digiteco.org">DIGITECO</a>
    </div>`
    : "";

  return `<footer class="ns-site-footer">
  <div class="ns-frame">
    <div class="ns-footer-grid">
      <div class="ns-footer-col">
        <h2>Standards &amp; Specs</h2>
        <ul>
          <li><a href="/protocols">7 Core Protocol Guides</a></li>
          <li><a href="/protocols/lga-governance-stack">14 LGA Municipal Modules</a></li>
          <li><a href="/rfcs">14 Normative Core RFCs</a></li>
          <li><a href="/conformance">Browser Conformance Testbed</a></li>
        </ul>
      </div>
      <div class="ns-footer-col">
        <h2>Sector &amp; Atlas Data</h2>
        <ul>
          <li><a href="/sectors">32-Industry Capability Ledger</a></li>
          <li><a href="/atlas/states">36 States &amp; FCT Atlas</a></li>
          <li><a href="/atlas/lga-774">774 LGAs &amp; Area Councils</a></li>
          <li><a href="/sectors#methodology">Primary Evidence Sources</a></li>
        </ul>
      </div>
      <div class="ns-footer-col">
        <h2>Governance &amp; Community</h2>
        <ul>
          <li><a href="/governance#charter">Institutional Charter</a></li>
          <li><a href="/governance#working-groups">6 Working Group Portals</a></li>
          <li><a href="/governance#faqs">Frequently Asked Questions</a></li>
          <li><a href="/governance/wg-01">Submit a Public Proposal</a></li>
        </ul>
      </div>
      <div class="ns-footer-col">
        <h2>Open Source &amp; Charter</h2>
        <ul>
          <li><a href="https://github.com/nigeriastack">GitHub Organization</a></li>
          <li><a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0-1.0</a> &amp; <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache-2.0</a></li>
          <li><a href="/governance#accessibility">Accessibility &amp; 5 Languages</a></li>
          <li><a href="/search">Search Registry</a></li>
        </ul>
      </div>
    </div>
    ${demarcationHtml}
    <div class="ns-footer-meta">
      <span>NigeriaStack v3.0 &middot; Open Technical Specification Commons</span>
      <span>WCAG 2.2 AA/AAA &middot; Zero-Literal W3C DTCG Design System</span>
    </div>
  </div>
</footer>`;
}

export function wrapDocument({
  title,
  description,
  batchCode,
  views,
  activeNav,
  bodyHtml,
  includeHomepageDemarcation = false,
  footerDemarcationId = "",
  jsonLd = null,
  extraCss = "",
  extraScript = "",
  rootBlock,
}) {
  const sharedCss = buildSharedCss(rootBlock);
  const jsonLdTag = jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n`
    : "";
  const switcherBtns = views
    .map(
      (v, idx) =>
        `<button type="button" class="ns-artboard-tab" data-view-target="${v.id}" aria-pressed="${idx === 0 ? "true" : "false"}">${escHtml(v.label)}</button>`
    )
    .join("\n        ");

  return `<!doctype html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escHtml(title)}</title>
<meta name="description" content="${escHtml(description)}">
${jsonLdTag}<style>
${sharedCss}
${extraCss}
</style>
</head>
<body>
<a class="ns-skip" href="#main-content">Skip to main content</a>
<div class="ns-artboard-bar" role="region" aria-label="Artboard template switcher">
  <div class="ns-frame ns-artboard-bar-inner">
    <span class="ns-artboard-label">NigeriaStack v3.0 Hi-Fi Artboard &middot; ${escHtml(batchCode)}</span>
    <div class="ns-artboard-tabs">
      ${switcherBtns}
    </div>
  </div>
</div>
${renderHeader(activeNav)}
<main id="main-content" tabindex="-1">
${bodyHtml}
</main>
${renderFooter({ includeHomepageDemarcation, footerDemarcationId })}
<script>
(function() {
  const menuBtn = document.getElementById("ns-menu-btn");
  const nav = document.getElementById("ns-primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  const tabs = Array.from(document.querySelectorAll("[data-view-target]"));
  const sections = Array.from(document.querySelectorAll("[data-view-panel]"));
  const homeDemarcation = document.getElementById("ns-home-only-demarcation");

  function activateView(viewId) {
    let matched = false;
    sections.forEach((sec) => {
      const isMatch = sec.getAttribute("data-view-panel") === viewId;
      sec.hidden = !isMatch;
      if (isMatch) matched = true;
    });
    if (!matched && sections.length > 0) {
      viewId = sections[0].getAttribute("data-view-panel");
      sections[0].hidden = false;
    }
    tabs.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-view-target") === viewId));
    });
    if (homeDemarcation) {
      homeDemarcation.hidden = viewId !== "home";
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-view-target");
      activateView(target);
      const url = new URL(window.location.href);
      url.searchParams.set("view", target);
      window.history.replaceState({}, "", url.toString());
    });
  });

  const params = new URLSearchParams(window.location.search);
  const initialView = params.get("view");
  if (initialView) activateView(initialView);
  if (params.get("chrome") === "clean") {
    const bar = document.querySelector(".ns-artboard-bar");
    if (bar) bar.hidden = true;
  }
})();
${extraScript}
</script>
</body>
</html>
`;
}
