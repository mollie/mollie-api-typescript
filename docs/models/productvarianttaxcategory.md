# ProductVariantTaxCategory

The tax category that identifies the correct fee type for this product variant.

## Example Usage

```typescript
import { ProductVariantTaxCategory } from "mollie-api-typescript/models";

let value: ProductVariantTaxCategory = "transaction-fees";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"transaction-fees" | Unrecognized<string>
```