# PricingRateSource

Indicates where this pricing rate comes from.

## Example Usage

```typescript
import { PricingRateSource } from "mollie-api-typescript/models";

let value: PricingRateSource = "base";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"base" | "segment" | "default" | Unrecognized<string>
```