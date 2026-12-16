# EntityPricingRateEmbedded

Objects that are embedded in this pricing rate, which the list endpoints always return.

## Example Usage

```typescript
import { EntityPricingRateEmbedded } from "mollie-api-typescript/models";

let value: EntityPricingRateEmbedded = {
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
};
```

## Fields

| Field                                                                                                                                                          | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `productVariant`                                                                                                                                               | [models.EntityProductVariant](../models/entityproductvariant.md)                                                                                               | :heavy_minus_sign:                                                                                                                                             | Identifies exactly which product a pricing rate relates to, so you can build pricing logic around the product<br/>itself instead of relying on naming conventions. |