# DisputeStatus

The current status of the dispute.

## Example Usage

```typescript
import { DisputeStatus } from "mollie-api-typescript/models";

let value: DisputeStatus = "response-required";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"open" | "response-required" | "under-review" | "lost" | "won" | Unrecognized<string>
```