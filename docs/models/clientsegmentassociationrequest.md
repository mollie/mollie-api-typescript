# ClientSegmentAssociationRequest

## Example Usage

```typescript
import { ClientSegmentAssociationRequest } from "mollie-api-typescript/models";

let value: ClientSegmentAssociationRequest = {
  pricingSegment: "rpst_y27tcqhafthxeHYn5g9AH",
};
```

## Fields

| Field                                                                                                                                                                        | Type                                                                                                                                                                         | Required                                                                                                                                                                     | Description                                                                                                                                                                  | Example                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pricingSegment`                                                                                                                                                             | *string*                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                           | The ID of the pricing segment to assign this client to. Pass `null` to detach the client from its current<br/>segment. This field is mandatory, even when you're passing `null`. | rpst_y27tcqhafthxeHYn5g9AH                                                                                                                                                   |