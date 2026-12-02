# EntityFileStatus

The current status of the file.

## Example Usage

```typescript
import { EntityFileStatus } from "mollie-api-typescript/models";

let value: EntityFileStatus = "accepted";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"pending" | "accepted" | "rejected" | "failed" | Unrecognized<string>
```