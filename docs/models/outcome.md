# Outcome

The canonical outcome of the resolution.

## Example Usage

```typescript
import { Outcome } from "mollie-api-typescript/models";

let value: Outcome = "LOST";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"WON" | "LOST" | Unrecognized<string>
```