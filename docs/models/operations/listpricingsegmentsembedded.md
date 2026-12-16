# ListPricingSegmentsEmbedded

## Example Usage

```typescript
import { ListPricingSegmentsEmbedded } from "mollie-api-typescript/models/operations";

let value: ListPricingSegmentsEmbedded = {
  pricingSegments: [
    {
      resource: "pricing-segment",
      id: "rpst_y27tcqhafthxeHYn5g9AH",
      name: "Amsterdam Bars",
    },
  ],
};
```

## Fields

| Field                                                                 | Type                                                                  | Required                                                              | Description                                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `pricingSegments`                                                     | [models.EntityPricingSegment](../../models/entitypricingsegment.md)[] | :heavy_check_mark:                                                    | A list of pricing segments.                                           |