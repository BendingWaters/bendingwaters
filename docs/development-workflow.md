# Development Workflow & Governance — Bending Waters Africa

## 1. Progressive Agentic Engineering Cycle

Every feature, architectural change, or phase follows an eight-stage lifecycle:

1. **RESEARCH**: Inspect the actual repository, installed dependency versions, `node_modules/next/dist/docs/`, existing components, and verified business requirements before proposing changes.
2. **PLAN**: Define the exact scope, target files, component boundaries, dependencies, SEO/motion implications, and verification plan.
3. **APPROVE**: Present significant architectural, design, dependency, content-strategy, or business decisions for explicit approval before implementing.
4. **IMPLEMENT**: Execute only the approved scope. Inspect existing files before modifying; preserve working functionality; avoid speculative abstractions or unrelated refactors.
5. **VERIFY**: Run all applicable automated and visual checks and report exact observed outcomes.
6. **REFINE**: Resolve reproducible issues uncovered during verification without expanding scope into future phases.
7. **DOCUMENT**: Update `docs/` and rules whenever durable architectural, design, or strategic decisions are approved or revised.
8. **CONTINUE**: Stop at phase boundaries, report clearly, and await approval before moving to the next phase.

## 2. Verification Standards

Never claim a check passed unless it was actually executed and observed in the current state of the codebase.

Standard verification checklist (apply all checks relevant to the phase):
- **Linting**: `npm run lint` (`eslint` flat config).
- **Type Checking**: `npx --no-install tsc --noEmit`.
- **Production Build**: `npm run build` (`next build`).
- **Development Server**: Confirm `npm run dev` compiles cleanly without warnings or runtime errors.
- **Browser & Responsive Inspection** *(whenever UI, layout, CSS, or motion changes)*: Inspect the live page on desktop and mobile viewports, verify zero browser console errors or failed network requests, check Tailwind styling, keyboard focus, and reduced-motion behaviour.
- **Tailwind-First Styling Review** *(whenever UI, layout, or styling changes)*: Confirm styles adhere to `docs/design-system/tailwind-styling-conventions.md` (7-step Styling Decision Hierarchy, design tokens & `@utility` reuse, minimal vanilla CSS, zero unapproved CSS files/libraries, no repeated arbitrary bracket values, and non-competing Tailwind/GSAP property boundaries).
- **Git Diff Review**: Run `git status` and `git diff` to ensure changes are minimal, intentional, and free of unintended artifacts.

If any check cannot be completed (for example, blocked tooling or missing credentials), mark it explicitly as **Not verified** and explain why.

## 3. Decision Management

Durable project decisions must be recorded in the relevant `docs/*.md` file (or a dedicated decision record once needed). Every recorded decision must capture:
- **What was decided**: Concrete technical, design, SEO, or scope choice.
- **Why it was selected**: Business rationale, trade-offs, and constraints.
- **Architectural implications**: Impact on routing, rendering, dependencies, styling, SEO, or future phases.

Governance rules:
- Never silently alter approved business, SEO, or design requirements.
- If two requirements conflict, pause, highlight the conflict clearly, and ask for clarification.
- Update or remove outdated decisions when superseded so documentation never drifts from reality.

## 4. Content & Fact Integrity

- Bending Waters Africa's existing website (`https://bendingwaters.africa/`) and approved client inputs are the sole factual source of truth.
- Never invent company statistics, client logos, testimonials, case study outcomes, SEO search volumes, ranking positions, or analytics credentials.
- Use clearly labelled placeholders or ask the stakeholder whenever required business details are missing.

## 5. Version Control & Release Discipline

- Preserve existing Git history, branches, and configured remotes (`origin`).
- Keep `.gitignore` covering `node_modules`, `.next/`, build outputs, `.env*` secrets, `*.tsbuildinfo`, `next-env.d.ts`, and temporary files.
- Keep diffs scoped to the approved phase — avoid reformatting untouched files.
- Do **not** create commits, push to remote repositories, create remotes, or deploy to production without explicit user approval.
