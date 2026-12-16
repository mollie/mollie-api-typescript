# ListEntityPartnerClientPricingSegment

The pricing segment this client is assigned to. `null` if the client isn't assigned to a segment.

## Example Usage

```typescript
import { ListEntityPartnerClientPricingSegment } from "mollie-api-typescript/models";

let value: ListEntityPartnerClientPricingSegment = {
  resource: "pricing-segment",
  id: "rpst_y27tcqhafthxeHYn5g9AH",
  name: "Amsterdam Bars",
};
```

## Fields

| Field                                                                                             | Type                                                                                              | Required                                                                                          | Description                                                                                       | Example                                                                                           |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `resource`                                                                                        | *string*                                                                                          | :heavy_check_mark:                                                                                | Indicates the response contains a pricing segment object. Will always contain `pricing-segment`.  | pricing-segment                                                                                   |
| `id`                                                                                              | *string*                                                                                          | :heavy_check_mark:                                                                                | The identifier uniquely referring to this pricing segment. Example: `rpst_y27tcqhafthxeHYn5g9AH`. | rpst_y27tcqhafthxeHYn5g9AH                                                                        |
| `name`                                                                                            | *string*                                                                                          | :heavy_check_mark:                                                                                | The name of the pricing segment.                                                                  | Amsterdam Bars                                                                                    |