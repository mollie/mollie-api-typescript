# CreatePricingSegmentResponse

A pricing group you can assign clients to. Each pricing segment can have its own collection of segment rates
that override your organization's base rates.

## Example Usage

```typescript
import { CreatePricingSegmentResponse } from "mollie-api-typescript/models/operations";

let value: CreatePricingSegmentResponse = {
  resource: "pricing-segment",
  id: "rpst_y27tcqhafthxeHYn5g9AH",
  name: "Amsterdam Bars",
  links: {
    self: {
      href: "https://...",
      type: "application/hal+json",
    },
    documentation: {
      href: "https://...",
      type: "application/hal+json",
    },
  },
};
```

## Fields

| Field                                                                                             | Type                                                                                              | Required                                                                                          | Description                                                                                       | Example                                                                                           |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `resource`                                                                                        | *string*                                                                                          | :heavy_check_mark:                                                                                | Indicates the response contains a pricing segment object. Will always contain `pricing-segment`.  | pricing-segment                                                                                   |
| `id`                                                                                              | *string*                                                                                          | :heavy_check_mark:                                                                                | The identifier uniquely referring to this pricing segment. Example: `rpst_y27tcqhafthxeHYn5g9AH`. | rpst_y27tcqhafthxeHYn5g9AH                                                                        |
| `name`                                                                                            | *string*                                                                                          | :heavy_check_mark:                                                                                | The name you gave this pricing segment.                                                           | Amsterdam Bars                                                                                    |
| `links`                                                                                           | [operations.CreatePricingSegmentLinks](../../models/operations/createpricingsegmentlinks.md)      | :heavy_check_mark:                                                                                | An object with several relevant URLs. Every URL object will contain an `href` and a `type`<br/>field. |                                                                                                   |