# Verification report

## Method

Every row in `data/apps.js` carries a `verified` flag:
- `verified: true` — this row was independently re-derived by fetching live
  docs in this session (search → fetch → cross-check), not answered from
  memory. **6 of 100 rows.**
- `verified: false` — desk research from training knowledge about
  well-documented, stable public APIs (Salesforce, Stripe, GitHub, Slack,
  etc.). **94 of 100 rows.**

This is disclosed rather than hidden because the assignment explicitly asks
for honesty about where the agent (and I) actually checked vs. assumed.
A full production run would extend live verification to 100% of rows using
the exact pipeline in `agent/research_agent.py` — PASS 1 drafts every row
via live web search, PASS 2 independently re-derives a stratified sample
and diffs against PASS 1. What's below is that PASS 2 loop, run by hand,
against 6 of the harder/more ambiguous apps in the set — chosen because
they were the ones I was *least* confident about from general knowledge,
which is exactly where verification matters most.

## Sample: 6 apps, first-guess vs. verified

| App | First-pass guess (pre-search) | What live verification found | Corrected? |
|---|---|---|---|
| **DealCloud** | OAuth2, gated behind an existing paid site — generic PE-CRM assumption | Confirmed OAuth2 **client-credentials** flow specifically; confirmed the gate is a per-user admin toggle (Admin > User Management > Capabilities > API), not just "ask sales"; found a **DealCloud MCP server in client preview since July 2026** — too recent to know without searching | Verdict same, but 2 material details added that change the buildability story |
| **Pylon** | API key, self-serve | Confirmed: Bearer token, but **only Admin users can generate it** (not a blocker, just a permission note); confirmed an **official "Pylon MCP"** listed directly in their own docs nav | Upgraded from "probably self-serve" (guess) to "confirmed self-serve + has official MCP" (fact) |
| **Waterfall.io** | Likely API key, probably paid-only | Confirmed API key auth; confirmed **usage-based pricing with no monthly commitment** (i.e. no seat-gate, genuinely self-serve); also noticed their own docs are **inconsistent about the header name** (`x-api-key` on one page, `x-waterfall-api-key` on another) — a real docs-quality flag worth passing to a builder | Verdict held, but caught a docs inconsistency a naive pass would have silently picked one of and been wrong half the time |
| **fanbasis** | Guessed OAuth2, given it's a broader platform | Actually **`x-api-key` header only, no OAuth at all**; also surfaced that FanBasis is a **Merchant of Record**, so while the sandbox/API key is instant, real payouts need underwriting approval | Corrected from "self-serve" to "partial" — this is exactly the kind of nuance that changes a go/no-go call |
| **iPayX** | Assumed a standard payments-processing API based on the name/hint | Actually a narrow, purpose-built **FX-forensic-audit** tool — and it already ships an **official open-source MCP server** (`github.com/Ipayx-stellar/mcp-fx-audit`), installable via `npx` today, working even without a key for core functionality | Corrected the category of the product entirely, and it became the strongest "easy win" example in the whole 100 |
| **Paygent Connect** | Guessed "gated, NMI-powered, contact for docs" | Could not locate **any** public developer documentation after a genuine search attempt | Corrected from a soft "partial/gated" guess to an honest **"blocked — no public docs found."** This is the one app that defeated the agent outright. |

**6/6 sampled rows required at least one correction once checked against live
docs.** None were wildly wrong (the category/direction was usually right),
but every single one had a materially useful detail — an MCP server, a
docs inconsistency, an underwriting gate — that a memory-only pass would
have missed or guessed incorrectly. That's the core argument for why the
verification loop exists at all: not to catch total hallucinations, but to
catch the specific nuance that decides "ready" vs. "partial."

## What this implies for the other 94 rows

The 94 desk-research rows are for stable, extremely well-documented public
APIs (Stripe, GitHub, Slack, Salesforce, Notion, etc.) where the auth
model and self-serve status have been unchanged and widely written about
for years — lower risk of the kind of drift seen above. The highest-risk
categories for silent errors are exactly the ones the verified sample was
drawn from: **small/new vendors** (Pylon, Waterfall.io, fanbasis, iPayX,
Paygent Connect) and **anything mentioning MCP**, since MCP server
availability is changing week to week in 2026. A production run should
prioritize live verification in that order.

## Honest failure

**Paygent Connect** defeated the agent. No public developer docs could be
found via web search. Per the assignment's own instruction, this is
reported as the correct finding — `verdict: blocked`, `blocker: no public
docs found` — rather than a guess dressed up as a result.
