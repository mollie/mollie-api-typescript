# EntityPricingRate

Defines the variable and fixed rate for a single product variant, identified by `productVariantId` and
labeled by `name` (for example "iDEAL"). Rates can be set at the organization level (base rates) or at the
pricing segment level (segment rates). All rates are VAT-inclusive.

## Example Usage

```typescript
import { EntityPricingRate } from "mollie-api-typescript/models";

let value: EntityPricingRate = {
  resource: "pricing-rate",
  id: "rpr_A3DsqetQiPs3DeYlteqpN",
  productVariantId: "bvar_F7HzswwWiPa7BdUhzehoH",
  name: "iDEAL",
  source: "base",
  fixedRate: {
    currency: "EUR",
    value: "10.00",
  },
  variableRate: "2.50",
  embedded: {
    productVariant: {
      resource: "product-variant",
      id: "bvar_F7HzswwWiPa7BdUhzehoH",
      description: "Cards - Online - European Visa Consumer Debit",
      type: "payment-method",
      taxCategory: "transaction-fees",
      dimensions: {
        "paymentMethod": "cards",
        "channel": "online",
        "transactionType": "payment",
      },
    },
  },
};
```

## Fields

| Field                                                                                                                         | Type                                                                                                                          | Required                                                                                                                      | Description                                                                                                                   | Example                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                                    | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | Indicates the response contains a pricing rate object. Will always contain `pricing-rate`.                                    | pricing-rate                                                                                                                  |
| `id`                                                                                                                          | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | The identifier uniquely referring to this pricing rate. Example: `rpr_A3DsqetQiPs3DeYlteqpN`.                                 | rpr_A3DsqetQiPs3DeYlteqpN                                                                                                     |
| `productVariantId`                                                                                                            | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | The identifier of the product variant this rate applies to.                                                                   | bvar_F7HzswwWiPa7BdUhzehoH                                                                                                    |
| `name`                                                                                                                        | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | A human-readable name for this pricing rate.                                                                                  | iDEAL                                                                                                                         |
| `source`                                                                                                                      | [models.PricingRateSource](../models/pricingratesource.md)                                                                    | :heavy_check_mark:                                                                                                            | Indicates where this pricing rate comes from.                                                                                 | base                                                                                                                          |
| `fixedRate`                                                                                                                   | [models.FixedRate](../models/fixedrate.md)                                                                                    | :heavy_check_mark:                                                                                                            | N/A                                                                                                                           |                                                                                                                               |
| `variableRate`                                                                                                                | *string*                                                                                                                      | :heavy_check_mark:                                                                                                            | The variable fee charged per transaction, as a percentage of the transaction amount (0-100), VAT-inclusive.<br/>Up to 2 decimals. | 2.50                                                                                                                          |
| `embedded`                                                                                                                    | [models.EntityPricingRateEmbedded](../models/entitypricingrateembedded.md)                                                    | :heavy_check_mark:                                                                                                            | Objects that are embedded in this pricing rate, which the list endpoints always return.                                       |                                                                                                                               |