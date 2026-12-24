# EntityWebhookEventWebhookEventTypesResponse

The list of events to enable for this webhook. You may specify `'*'` to add all events, except those
that require explicit selection.

## Example Usage

```typescript
import { EntityWebhookEventWebhookEventTypesResponse } from "mollie-api-typescript/models";

let value: EntityWebhookEventWebhookEventTypesResponse = "payment-link.paid";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"payment.paid" | "payment.authorized" | "payment.failed" | "payment.canceled" | "payment.expired" | "payment.pending" | "refund.queued" | "refund.pending" | "refund.processing" | "refund.refunded" | "refund.failed" | "refund.canceled" | "chargeback.received" | "chargeback.reversed" | "capture.succeeded" | "capture.failed" | "payment-link.paid" | "balance-transaction.created" | "payout.initiated" | "payout.processing-at-bank" | "payout.completed" | "payout.canceled" | "payout.failed" | "sales-invoice.created" | "sales-invoice.issued" | "sales-invoice.canceled" | "sales-invoice.paid" | "sales-invoice.e-invoice-failed" | "sales-invoice.e-invoice-issued" | "business-account-transfer.requested" | "business-account-transfer.initiated" | "business-account-transfer.pending-review" | "business-account-transfer.processed" | "business-account-transfer.failed" | "business-account-transfer.blocked" | "business-account-transfer.returned" | "business-account-draft-transfer.created" | "business-account-draft-transfer.approved" | "business-account-draft-transfer.declined" | "business-account-draft-transfer.requested" | "business-account-draft-transfer.executed" | "business-account-draft-transfer.failed" | "business-account.created" | "unmatched-credit-transfer.received" | "unmatched-credit-transfer.matched" | "unmatched-credit-transfer.returned" | "unmatched-credit-transfer.expired" | "unmatched-credit-transfer.match.completed" | "unmatched-credit-transfer.match.failed" | "unmatched-credit-transfer.return.completed" | "unmatched-credit-transfer.return.failed" | "report.completed" | "report.failed" | "dispute.created" | "dispute.updated" | "dispute.resolved" | "file.accepted" | "file.rejected" | "file.failed" | "*" | Unrecognized<string>
```