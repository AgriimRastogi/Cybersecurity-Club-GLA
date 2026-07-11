# 404 Society — Design System

> Reference inspiration: RL Handbook (dark canvas, node-graph "map," monospace
> technical labels, restrained motion). This doc adapts that language for a
> **cybersecurity club** — swap "textbook calm" for "terminal focus."
> The current build (see `walkthrough.md`) uses a light, off-white
> developer-tool look. This system defines the **dark, ops-console** direction
> and how to layer it in without breaking what already works.

---

## 1. Design Philosophy

Three words: **Terminal. Signal. Restraint.**

- **Terminal** — the site should feel like a tool a hacker would actually
  want open in a tab, not a marketing site. Monospace where it matters,
  real data over stock icons, no decorative fluff.
- **Signal** — one accent color, used sparingly, means something (alert,
  live, active). If everything glows red, nothing does.
- **Restraint** — motion and color are seasoning, not the meal. Prefer a
  static, legible layout that earns its details over a busy one.

The RL Handbook reference nails restraint and the "map as hero interaction"
idea. We keep both, but reinterpret the palette and iconography for security
(threats/paths/nodes → attack surfaces, not algorithms), and tighten the
typographic contrast so it reads as *club*, not *academic paper*.

---

## 2. Color System

Dark is the primary mode; light (already shipped) becomes the secondary
mode. Both share the same tokens, just inverted.

### Dark mode (new default)
| Token | Value | Use |
|---|---|---|
| `--bg-canvas` | `#0a0a0b` | Page background |
| `--bg-surface` | `#111113` | Cards, panels, nav |
| `--bg-surface-raised` | `#17171a` | Modals, popovers, hovered cards |
| `--border-hairline` | `#232326` | 1px borders on dark surfaces |
| `--text-primary` | `#f5f5f5` | Headlines, primary copy |
| `--text-secondary` | `#9a9aa0` | Supporting copy, captions |
| `--text-muted` | `#5c5c62` | Disabled, placeholder |
| `--accent-signal` | `#ff3b30` | The one red — CTAs, live indicators, flags captured |
| `--accent-signal-dim` | `#7a1712` | Red used at low opacity for glows/gradients |
| `--accent-success` | `#2ecc71` | Correct flag, passed check, "secure" states |
| `--accent-warn` | `#f5a623` | Caution, in-progress, medium severity |

### Light mode (existing, keep as-is)
Reuse the current tokens from `index.css` (`#fafafa` canvas / `#ffffff`
surface / `#ebebeb` hairline / ink-black text) — just map the same red
accent onto `--accent-signal` so both themes share one meaning for red.

### Rules
- Never use pure `#000000` or pure `#ffffff` for large surfaces — matches
  the reference's near-black `#0a0a0b`, avoids harsh contrast/eye strain.
- Red is reserved for: primary CTA, "live/active" badges, severity=critical,
  captured-flag success flash (yes, red *and* green both mean "success" in
  different contexts — CTF convention — keep them visually distinct: red
  glow = flag captured, green = validation passed).
- Gradients are radial and low-opacity only (mesh backgrounds), never a
  full-saturation linear gradient across text.

---

## 3. Typography

| Role | Font stack | Notes |
|---|---|---|
| Display / Hero | `Geist`, `Inter`, system-ui | Negative tracking on large sizes: `-2.4px` at 72px+, scale down proportionally |
| Body | `Inter`, system-ui | 16px base, 1.6 line-height |
| Mono / Labels / Code | `JetBrains Mono`, `Berkeley Mono`, `ui-monospace` | Nav labels, badges, terminal output, flags, hashes, IPs — anything that should read as "data" |

- Section eyebrows (`ABSTRACT`, `POLICY-BASED`, `FOUNDATIONS` in the
  reference) → uppercase mono, `letter-spacing: 0.15em`, `text-secondary`
  color, 12–13px. Use this pattern for page eyebrows: `TEAM`, `ACHIEVEMENTS`,
  `PLAYGROUND`.
- Buttons use mono, not display font — reinforces "console command" feel
  (`LOCK IN` in the reference is a good model; ours might read `INITIATE`,
  `> JOIN_404`, `RUN_EXPLOIT`).

---

## 4. The Signature Interaction: "The Map"

The reference's biggest idea isn't the color palette — it's turning a
**site-wide concept map into a navigable graph** as an alternate hero path
("or explore the map of RL →"). For 404 Society, repurpose this as:

### `Roadmaps.tsx` → **Attack Surface Map**
Reframe the existing roadmap tree as a force-directed graph (matches image 2):
- Nodes = skills/topics (Recon, SQLi, XSS, Buffer Overflow, Privilege
  Escalation, Blue Team Triage, etc.), sized by relevance/how commonly
  taught (mirrors "size = rough use" legend).
- Node style: hollow ring = foundational concept, filled dot = advanced/
  specialized, dim/dashed = "chapter coming soon" equivalent →
  "workshop coming soon."
- Territories (faint background labels, like `FOUNDATIONS`,
  `POLICY-BASED` in the reference) become `RECON`, `WEB EXPLOITATION`,
  `BINARY EXPLOITATION`, `FORENSICS`, `BLUE TEAM`.
- Clicking a node opens a side panel with resources (TryHackMe,
  PortSwigger, HTB) — same UX as the reference's node → chapter link.
- Include the same utility affordances: search, "find my path" (adapted
  from "find my algorithm" — a 2-3 question quiz routing to a starting
  node), zoom controls bottom-right.
- Keep the sparse edge-lines and low-opacity connecting paths — it's what
  makes the graph feel like a real network map instead of a mind-map
  clip-art.

### `Home.tsx` hero
Borrow the two-path hero pattern: primary CTA (`INITIATE ACCESS` /
`JOIN_404`) + secondary text link (`or explore the attack map →`) routing
into the graph above. Keep the existing mesh-gradient background but dim it
under the new dark tokens.

---

## 5. Components

- **Cards/Panels**: `--bg-surface`, 1px `--border-hairline`, 8–12px radius,
  soft stacked shadow (`0 1px 2px rgba(0,0,0,.4), 0 8px 24px rgba(0,0,0,.25)`).
  No red border by default — red border only on hover/active/selected.
- **Buttons (primary)**: solid `--accent-signal` fill on light-mode inverse
  text, mono label, subtle scale-on-hover (1.02), never a bouncy easing —
  use `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Badges/tags** (severity, category, team role): mono, uppercase, pill,
  colored by `--accent-warn` / `--accent-signal` / `--accent-success`
  per severity — reuse across Achievements (CTF placement tiers) and
  Playground (challenge difficulty).
- **Terminal/console blocks** (Join.tsx's sanitization log, Playground's
  SQLi/XSS output): true monospace, `--bg-canvas`-on-`--bg-surface-raised`
  contrast, blinking-cursor caret, muted syntax highlighting (keep it to 2–3
  colors max: text, accent-signal for flagged/blocked input, accent-success
  for sanitized/safe).
- **Focus rings**: keep the existing `focus-visible` ring approach — on
  dark surfaces, ring color = `--accent-signal` at 60% opacity, 2px offset.

---

## 6. Motion

- Keep the existing `framer-motion` constraint: animate `opacity`/`transform`
  only, no layout-triggering properties.
- Durations: 150–250ms for hover/press, 300–400ms for page/panel transitions.
  Nothing in the reference feels "snappy for effect" — mirror that calm pace.
- Graph-specific: node hover = scale 1.0 → 1.15 + brief glow
  (`box-shadow` accent, 200ms), edge lines brighten from `--border-hairline`
  to `--text-secondary` on connected-node hover, not on every hover.
- Avoid particle/glitch effects as a default — reserve "glitch" text
  scramble (a genuinely on-brand cybersecurity motif) for **one** high-impact
  moment only, e.g. the hero headline on first load, or a flag-capture
  success state in Playground. Overusing it reads as cliché rather than
  intentional.

---

## 7. Applying This Across Existing Pages

| Page | Adaptation |
|---|---|
| Navbar | Dark sticky bar, `--bg-surface` + hairline bottom border, mono nav labels, red active-tab indicator (spring, keep existing) |
| Home | Dark mesh hero, two-path CTA (§4), motto cards get hairline border instead of shadow-only |
| About | Keep copy structure; eyebrow labels in mono uppercase per §3 |
| Achievements | Category badges use severity-style pills (§5) |
| Team | Board cards on `--bg-surface`, modal (`TeamMemberModal`) becomes dark dialog with hairline border, same content structure |
| Announcements | Recruitment steps rendered as a small linear "graph" (reuses node/edge visual language at smaller scale) |
| FAQ | No visual change needed beyond token swap |
| Join | Terminal console block styling (§5) for the sanitization log |
| Playground | Full console aesthetic; flag-capture triggers the one-time glitch/success motion (§6) |
| Roadmaps | Rebuilt as the Attack Surface Map (§4) — this is the flagship page |

---

## 8. What "Improve Upon" Means Here

Relative to the reference screenshots specifically:
1. **Give red actual meaning** instead of using it only as a decorative
   cursor spotlight — tie it to severity/live-state semantics club-wide.
2. **Make the map bidirectional** — reference is browse-only; ours should
   let a member's Playground/Achievement progress light up nodes they've
   already covered (subtle, no gamification overkill).
3. **One glitch moment, not zero** — reference is very restrained (arguably
   too neutral for a security brand); we keep the restraint but spend one
   deliberate motion budget on-theme.
4. **Dual-theme, not dark-only** — ship dark as default while preserving the
   already-built light mode, via shared tokens (§2), so the site doesn't
   regress the completed work in `walkthrough.md`.
