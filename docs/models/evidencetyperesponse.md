# EvidenceTypeResponse

The type of evidence attached to a dispute defense.

## Example Usage

```typescript
import { EvidenceTypeResponse } from "mollie-api-typescript/models";

let value: EvidenceTypeResponse = "shipping-proof";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"shipping-proof" | "customer-communication" | "refund-proof" | "cancellation-policy" | "terms-of-service" | "receipt" | "other" | Unrecognized<string>
```