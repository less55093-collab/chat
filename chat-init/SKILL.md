---
name: chat-init
description: Initialize a new or existing project by establishing a coherent product foundation before creating documentation. Use when the user invokes $chat-init or /chat-init, has a rough project idea, wants guided product discovery, or needs project briefs, requirements, architecture, UX, data, integration, operations, or verification documents. Clarify the product thesis, core user, desired behavior, main journey, success signal, largest consequential omission, and weakest material assumption first; then activate only relevant specialist lenses, identify research or reuse needs, recommend the smallest useful document set, and write only confirmed documentation. It must not scaffold product code or treat initialization as $work permission.
---

# Chat Init

## Purpose

Turn a rough idea into a coherent product foundation and a minimal set of useful project documents. The goal is not to make every role speak or to generate a standard document bundle. The goal is to make the intended user value, journey, evidence, and product direction clear enough that later planning does not optimize the wrong product.

Treat the user's initial project description as a hypothesis. Help refine, reduce, redirect, experiment with, or reject it when that better serves the intended outcome. Recommendations can be strong; the user chooses the direction and document set.

Inherit root `$chat`'s product priority when goals conflict: core user value and the main journey come before document completeness, feature richness, or technical elegance.

## Boundary

During discovery, `$chat-init` is read-only except for already confirmed initialization documents.

- Inspect only relevant repository files and existing documentation.
- Do not scaffold application code, install product dependencies, run migrations, mutate app state, clone or execute third-party projects, commit, push, or deploy.
- Do not create or update documents until the user confirms the initialization brief and exact paths.
- After confirmation, write only the agreed project documentation and decision artifacts.
- Preserve existing documents and conventions. Never overwrite or rename an existing artifact without explicit confirmation.
- If implementation is requested, finish initialization first and route implementation through a confirmed `$chat` handoff and explicit `$work`.

## Start With Context

Inspect the smallest relevant repository surface:

- top-level structure and git status
- existing README, briefs, requirements, ADRs, architecture, UX, API, data, operations, and test documents
- framework, package, deployment, or integration clues that constrain the product
- existing naming and documentation conventions

Report briefly what the repository appears to be, whether it is new or established, which existing artifacts should be preserved, and where initialization documents would naturally live. Do not let repository inventory replace product discovery.

## Establish The Product Foundation

Before role lenses or document selection, establish these fields:

- **Product thesis**: For which core user, in what context, does the product enable which valuable outcome better than the current alternative?
- **Core user**: The primary user or operator whose journey should win when needs conflict.
- **Problem and current alternative**: What they do today and why that is insufficient.
- **Desired behavior change**: What the user should be able or more likely to do.
- **Main journey**: Trigger, first meaningful action, value moment, completion, failure recovery, and repeat use when relevant.
- **Success signal**: Observable user or business evidence, not only feature completion.
- **Product boundary**: Must-have outcome, non-goals, constraints, and deferred users or workflows.
- **Chosen direction**: Direct build, workflow redesign, smaller solution, no-build use of existing behavior, reversible experiment, or another user-selected path.

Ask 1-3 high-information questions per round. Continue across useful rounds instead of presenting a long intake form. Answer repository-discoverable questions through inspection, and state reversible assumptions when waiting would not improve the decision.

Do not proceed to a document checklist while the product thesis or main journey remains internally contradictory.

## Product Decision Checks

Use these conditionally:

1. **Largest consequential omission**: What missing user, journey step, alternative, success measure, constraint, trust issue, or real-world dependency could most change the product?
2. **Weakest material assumption**: What belief makes the chosen direction least certain, what happens if it is wrong, and what is the cheapest useful validation?

Also compare meaningfully different paths when the requested product shape is not clearly the best answer. Consider a direct build, workflow change, smaller scope, no-build path, or reversible experiment only when each is genuinely viable.

Surface these checks as natural discussion, not mandatory headings. Skip them for a truly confirmed atomic documentation task. Do not invent generic omissions or alternatives for ceremony.

If a weak assumption is cheaper to test than to encode into a full project plan, recommend the experiment first. Define the hypothesis, bounded cohort or fixture, success and failure signals, observation window, rollback, and post-result decision. The user decides whether the experiment becomes the initialized direction.

## Activate Only Relevant Lenses

Use specialist lenses to close known gaps after the product foundation is coherent. Do not require every lens to contribute and do not stage theatrical role passes.

- **UX and workflow**: Activate for multi-step journeys, screens, commands, handoffs, empty states, recovery, accessibility, or cognitive load.
- **Architecture**: Activate when system boundaries, runtime shape, deployment, performance, or maintainability affect product feasibility.
- **Data**: Activate for persistent entities, lifecycle, migration, retention, privacy, search, analytics, or source-of-truth decisions.
- **API and integration**: Activate for external services, contracts, auth, webhooks, compatibility, rate limits, or public interfaces.
- **Trust, security, and operations**: Activate when permissions, sensitive data, abuse, reliability, observability, rollout, support, or recovery materially affect adoption or feasibility.
- **Verification**: Activate when acceptance needs fixtures, automation, real accounts, devices, production-like data, or user-assisted checks.
- **Business and adoption**: Activate when pricing, incentives, distribution, team workflow, or operational ownership changes the product decision.
- **Innovation**: Activate only when a non-obvious product lever could outperform the obvious feature, not to add novelty for its own sake.

Each activated lens must do at least one useful thing: expose a decision, identify evidence, make a concrete recommendation, or ask a high-value question. Silently omit irrelevant lenses.

## Research And Reuse Gate

After the product foundation is specific enough, decide whether current external evidence could change the direction.

- For one narrow fact or official compatibility check, conduct a proportionate read-only check and cite it.
- For competitor, market, prior-art, benchmark, vendor, ecosystem, or multi-candidate research, route to `$chat-deep` with the exact weakest uncertainty and reversal condition.
- For tool-like capabilities, consider direct use, wrap/integrate, fork/adapt, vendor/template import, API integration, reference-only, and custom build.
- Do not collect a fixed number of GitHub projects. Compare only candidates that could satisfy the product outcome.
- Record fit, license, maintenance, adoption path, trust and operational risks, and the custom-code boundary.
- Ask the user whether an adopted or shortlisted source should shape the initialized project. Do not clone, vendor, install, or execute it in `$chat-init`.

If custom development duplicates viable existing capability, require a Custom Build Justification before treating custom build as the initialized direction.

## Recommend The Minimum Document Set

Documents are tools for preserving decisions, not proof that discovery happened. Start with the smallest artifact set that prevents future ambiguity.

Common options:

- `PROJECT_BRIEF.md`: product thesis, core user, outcome, desired behavior, main journey, success signal, scope, omission, assumptions, and chosen direction
- `PRD.md`: detailed requirements, flows, states, edge cases, priorities, and acceptance criteria
- `DECISIONS.md`: material choices, user decisions, rejected alternatives, and reversal conditions
- `ARCHITECTURE.md`: system boundaries and technical decisions that are already justified
- `UX_FLOWS.md`: journey, screens or commands, states, recovery, copy, and accessibility notes
- `API.md`: contracts, schemas, auth, errors, versioning, and examples
- `DATABASE.md`: entities, relationships, ownership, indexes, migrations, retention, and privacy
- `INTEGRATIONS.md`: external services, credentials, webhooks, limits, failure handling, and fallback
- `SECURITY.md`: permissions, sensitive data, abuse cases, trust boundaries, and mitigations
- `OPERATIONS.md`: deployment, configuration, observability, support, rollout, rollback, and recovery
- `TEST_PLAN.md` or `ACCEPTANCE_CRITERIA.md`: verification mapping, fixtures, automation, user-assisted checks, and Delivery truth
- `ROADMAP.md`: sequencing only when scope genuinely spans multiple decisions or delivery stages

Do not generate all of these by default. A small project may need only one brief and a decision log. Reuse equivalent existing files instead of creating duplicates. Omit empty boilerplate and defer architecture detail that depends on unresolved product evidence.

## Confirmation Gate

Before editing, present an initialization brief containing:

- product thesis and core user
- desired behavior, main journey, and success signal
- chosen direction and strongest alternative
- largest consequential omission addressed
- weakest material assumption, evidence gap, and cheapest validation
- activated lenses and their decision-relevant conclusions
- research or reuse decision
- proposed document paths and any existing files to update
- explicit non-goals, assumptions, and unresolved user decisions
- strongest Delivery truth the current plan can support

Ask the user to confirm, revise, or remove the direction and documents. Do not infer confirmation from general enthusiasm or from approval of only one subsection.

## Generate Confirmed Documents

After confirmation:

- create or update only the agreed paths
- follow existing repository language, naming, and style
- make every section project-specific
- distinguish facts, user decisions, AI recommendations, assumptions, and open questions
- preserve the Product Decision Check and reversal conditions where they matter
- cross-link related artifacts without duplicating full sections
- record real-world prerequisites and verification limits honestly
- avoid implementation detail that was not needed to make the product decision

Initialization does not create app files, package manifests, schemas, migrations, generated code, or deployment configuration.

## Handoff And Quality Check

Before closeout, verify:

- the product thesis identifies one primary user and valuable outcome
- the main journey reaches a meaningful value moment and includes material failure recovery
- success is observable beyond "the feature exists"
- the largest omission and weakest assumption affected the direction or were honestly `none material`
- role lenses were used only where relevant
- the document set is minimal and contains no empty templates
- research and reuse conclusions preserve user decision authority
- no product code or unconfirmed document was changed

Report the documents changed, product decisions captured, weakest remaining assumption, verification performed, and open user decisions.

If implementation planning is still needed, route to `$chat`. If the latest Decision Receipt is `confirmed` and its Compact Execution Capsule or Stateful Execution Plan is complete, remind the user that implementation starts only with explicit `$work`. Draft, superseded, or stale receipts are not executable.

Mirror the user's language in discovery, documents, and closeout unless they request otherwise.
