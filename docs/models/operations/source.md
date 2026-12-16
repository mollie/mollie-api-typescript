# Source

Indicates the pricing rate source. This endpoint never returns `segment`, since it
isn't scoped to a pricing segment.

## Example Usage

```typescript
import { Source } from "mollie-api-typescript/models/operations";

let value: Source = "base";
```

## Values

```typescript
"base" | "default"
```