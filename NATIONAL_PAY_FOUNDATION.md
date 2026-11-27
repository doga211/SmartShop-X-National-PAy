# SmartShop & National Pay — Foundation Blueprint

## Product boundary

**SmartShop** manages commerce: catalogues, suppliers, stock, outlets, orders, POS and fulfilment. **National Pay** manages payment orchestration and merchant payment services. They may share approved identity, notifications, audit and integration infrastructure, but payment data and privileged finance operations must have explicit boundaries.

## Proposed service domains

| Domain | Initial capabilities | Sensitive controls |
|---|---|---|
| SmartShop | Products, categories, suppliers, warehouses, inventory movements, outlets, orders, order items, deliveries | Stock movement authorization, outlet scope, audit trail |
| National Pay | Payment intents, provider adapters, payment events, merchant accounts, settlements, reconciliation, refunds, disputes | Verified provider events, idempotency, finance approvals, immutable ledger |
| Shared platform | Profiles, roles, permissions, notifications, audit events, API clients | Least privilege, MFA for privileged roles, server-side authorization |

These are logical domains, not an instruction to create tables immediately. Inspect the target database first and map existing structures before any migration.

## Payment lifecycle

`created → awaiting_customer_action → provider_pending → provider_confirmed → ledger_posted → merchant_notified → settlement_pending → settled`

Alternative terminal or exception states include `failed`, `expired`, `cancelled`, `reversed`, `refunded`, `disputed` and `reconciliation_exception`. A client-side redirect is not provider confirmation. Provider callbacks must be authenticated, validated and processed idempotently.

## Ledger invariants

1. Use balanced debit/credit entries for every posted financial transaction.
2. Do not allow administrators or client apps to directly edit customer wallet balances.
3. Keep posted ledger entries immutable; corrections use reversal/adjustment entries with references and approvals.
4. Store currency, amount in minor units (or an explicitly defined fixed-precision representation), transaction reference, provider reference, idempotency key and timestamps.
5. Separate customer funds, platform revenue, provider fees, merchant payable and settlement clearing accounts.
6. Enforce unique idempotency keys in the correct merchant/provider scope.
7. Reconcile internal records against provider statements and settlement confirmations.

## Access model (draft)

- Platform Super Admin: platform configuration; no unilateral ledger editing.
- SmartShop Operations: catalogue, inventory, outlet and order workflows only.
- National Pay Operations: payment monitoring and operational exceptions, without unrestricted finance approval.
- Finance Officer: settlement and reconciliation preparation.
- Finance Approver: separately approves controlled financial actions.
- Compliance Officer: reviews KYC/AML and suspicious activity cases where applicable.
- Auditor: read-only access to authorized audit and financial records.
- Merchant User: scoped access to own merchant transactions and reports.

Final roles and permissions require business and institutional approval. Authorization must be enforced server-side and by database policies, not merely by hiding UI controls.

## Regulatory and partner gates

Before live payment services, confirm the required Bank of South Sudan licensing/authorization position, contractual responsibilities, safeguarding arrangements, AML/CFT obligations, KYC requirements, data protection, dispute handling and settlement arrangements with qualified local counsel and relevant institutions. Government or public-service collections require explicit agreements and authorization. No provider or government partnership is assumed by this prototype.

## Work sequence while the Supabase account is unavailable

1. Preserve and improve the existing local prototype.
2. Agree on data ownership, user roles, merchant onboarding and transaction state definitions.
3. Prepare schema and API specifications as reviewable drafts only.
4. Once project access is restored, inspect existing schema, extensions, RLS, storage and auth settings.
5. Apply additive migrations only after inspection and approval; verify with test queries and security review.
