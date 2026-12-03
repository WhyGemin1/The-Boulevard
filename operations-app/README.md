# Boulevard OS — starter

This isolated, public-safe prototype contains a pure inventory review function and synthetic test fixtures. It is not connected to a merchant account and never changes store data.

## Run tests

Requires Node.js 22 or newer. From this directory, run `npm test`. No dependencies or credentials are needed.

## Scope

- Inventory: classify synthetic records for human review; unknown data fails closed.
- Workflow: future durable queue, bounded worker operations, verification and evidence records.
- Vendor and marketing: future modules, gated by evidence and authorization.

The function's REVIEW_DRAFT output is a recommendation, not approval or a write operation. A production implementation needs an authenticated adapter, protected-item checks, persisted before-state, concurrency controls, readback and explicit authorization.

Keep merchant records, credentials, private policies, customer data and supplier terms in private storage. Do not deploy this prototype or commit live data. See docs/FOUNDATION.md.
