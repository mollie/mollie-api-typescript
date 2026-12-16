# ListPricingSegmentsResponse

## Example Usage

```typescript
import { ListPricingSegmentsResponse } from "mollie-api-typescript/models/operations";

let value: ListPricingSegmentsResponse = {
  result: {
    count: 5,
    embedded: {
      pricingSegments: [],
    },
    links: {
      self: {
        href: "https://...",
        type: "application/hal+json",
      },
      previous: {
        href: "https://...",
        type: "application/hal+json",
      },
      next: {
        href: "https://...",
        type: "application/hal+json",
      },
      documentation: {
        href: "https://...",
        type: "application/hal+json",
      },
    },
  },
};
```

## Fields

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                 | [operations.ListPricingSegmentsResponseBody](../../models/operations/listpricingsegmentsresponsebody.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |