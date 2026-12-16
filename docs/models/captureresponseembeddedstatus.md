# CaptureResponseEmbeddedStatus

The capture's status.

## Example Usage

```typescript
import { CaptureResponseEmbeddedStatus } from "mollie-api-typescript/models";

let value: CaptureResponseEmbeddedStatus = "succeeded";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pending" | "succeeded" | "failed" | Unrecognized<string>
```