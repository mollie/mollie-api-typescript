# TaxSchemeVatTreatmentResponse

The VAT situation applied to this group of billable variants. Defaults to `standard` when omitted.

## Example Usage

```typescript
import { TaxSchemeVatTreatmentResponse } from "mollie-api-typescript/models";

let value: TaxSchemeVatTreatmentResponse = "standard";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"standard" | "exempt" | Unrecognized<string>
```