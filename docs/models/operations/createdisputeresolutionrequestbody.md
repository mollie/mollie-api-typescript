# CreateDisputeResolutionRequestBody

## Example Usage

```typescript
import { CreateDisputeResolutionRequestBody } from "mollie-api-typescript/models/operations";

let value: CreateDisputeResolutionRequestBody = {
  type: "loss-accepted",
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             | Example                                                 |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `type`                                                  | [models.ResolutionType](../../models/resolutiontype.md) | :heavy_check_mark:                                      | The type of resolution applied to the dispute.          | loss-accepted                                           |