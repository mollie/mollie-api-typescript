# ProductVariantType

Determines how this product variant's `dimensions` are structured.

## Example Usage

```typescript
import { ProductVariantType } from "mollie-api-typescript/models";

let value: ProductVariantType = "payment-method";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"payment-method" | Unrecognized<string>
```