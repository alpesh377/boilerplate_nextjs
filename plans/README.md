# Animation Improvement Plans

Audit baseline commit: `e7ced2c`  
Playbook reference: [AUDIT.md](../.agents/skills/improve-animations/AUDIT.md)

## Plans Index

| # | Title | Severity | Category | Status | Dependencies |
| --- | --- | --- | --- | --- | --- |
| [001](001-motion-tokens-and-reduced-motion.md) | Define Shared Motion Tokens, Global Reduced-Motion Rules, and MotionConfig | MEDIUM | Accessibility & Cohesion / Tokens | DONE | None |
| [002](002-scope-interactive-control-transitions.md) | Scope Interactive Control Transitions and Add Physical Press Feedback | HIGH | Performance, Purpose & Frequency, Easing & Physicality | DONE | 001 |
| [003](003-interruptible-overlay-transitions.md) | Replace Keyframed Overlay Animations with Interruptible Transitions and Align Select Origin | HIGH | Easing & Duration, Interruptibility, Cohesion | DONE | 001 |
| [004](004-crossfade-async-state-boundaries.md) | Crossfade Async State Transitions in DataStateBoundary, ProtectedShell, and RoleGuard | MEDIUM | Missed Opportunities & Interruptibility | DONE | 001 |
| [005](005-animate-form-validation-errors.md) | Smoothly Reveal and Collapse Form Validation Errors | MEDIUM | Missed Opportunities & Interruptibility | DONE | 001 |
| [006](006-choreograph-list-and-card-entrances.md) | Choreograph Auth Card, Dashboard Cards, and Record List Entrances | LOW | Cohesion & Missed Opportunities | DONE | 001 |

## Recommended Execution Order

1. **`001-motion-tokens-and-reduced-motion.md`** — Establishes `--ease-*`, `--duration-*`, `@media (prefers-reduced-motion: reduce)`, and `<MotionConfig>` that all subsequent plans consume.
2. **`002-scope-interactive-control-transitions.md`** — Eliminates `transition-all` and upgrades high-frequency controls (`Button`, `Switch`, `Checkbox`, `Badge`, inputs).
3. **`003-interruptible-overlay-transitions.md`** — Upgrades `Dialog`, `DropdownMenu`, `Select`, and `Tooltip` to interruptible `@starting-style` transitions within duration budgets.
4. **`004-crossfade-async-state-boundaries.md`** and **`005-animate-form-validation-errors.md`** (can run in parallel) — Adds `motion/react` `AnimatePresence` transitions to loading/error/empty swaps and validation errors.
5. **`006-choreograph-list-and-card-entrances.md`** — Adds non-uniform capped staggers and `AuthCard` entrance polish.
