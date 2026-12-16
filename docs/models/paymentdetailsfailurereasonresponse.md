# PaymentDetailsFailureReasonResponse

A failure code to help understand why the payment failed.

Note: `Unknown reason` is a PPRO-specific fallback value and is returned
as-is (title case, with a space), unlike every other value in this enum.
It's distinct from `unknown_reason`, which is the equivalent fallback for
card payments.

## Example Usage

```typescript
import { PaymentDetailsFailureReasonResponse } from "mollie-api-typescript/models";

let value: PaymentDetailsFailureReasonResponse = "card_declined";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"authentication_abandoned" | "authentication_failed" | "authentication_required" | "authentication_unavailable_acs" | "card_declined" | "card_expired" | "inactive_card" | "insufficient_funds" | "invalid_account" | "invalid_cvv" | "invalid_card_holder_name" | "invalid_card_number" | "invalid_card_type" | "possible_fraud" | "refused_by_issuer" | "shopper_blocked_card" | "unknown_reason" | "Unknown reason" | Unrecognized<string>
```