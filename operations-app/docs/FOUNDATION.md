# Foundation and release gates

Proposed architecture: a small server-side application, durable job queue and typed commerce adapter. Routine operations use deterministic code; model judgments produce structured proposals only. The first goal is a read-only inventory review, not a full autonomous platform.

## Milestones

1. Private repository and repeatable unit tests.
2. Read-only integration using least-privilege credentials stored outside Git.
3. Persistent task state with idempotency keys, leases and explicit failure records.
4. Dry-run batch manifests; independent eligibility and publication readback.
5. Separately authorized, bounded status corrections with rollback evidence.
6. Supplier evidence and contribution analysis.
7. Marketing draft and approval workflows.
8. Observability and commercial outcome measurement.

## Security and completion

No credentials, customer information, store exports or private business evidence in source control. No mutation in this starter. Production write permissions and hosting require separate authorization and testing. Treat missing data as unknown, not zero. A successful model response is not an execution result. Record actual status, evidence and failures; independently verify before declaring success. A private repository is required for merchant-specific code and configuration.
