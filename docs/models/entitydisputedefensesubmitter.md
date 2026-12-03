# EntityDisputeDefenseSubmitter

Indicates who submitted the dispute defense.

## Example Usage

```typescript
import { EntityDisputeDefenseSubmitter } from "mollie-api-typescript/models";

let value: EntityDisputeDefenseSubmitter = "me";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"customer" | "payment-method" | "me" | Unrecognized<string>
```