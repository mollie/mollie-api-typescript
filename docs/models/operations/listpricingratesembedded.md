# ListPricingRatesEmbedded

## Example Usage

```typescript
import { ListPricingRatesEmbedded } from "mollie-api-typescript/models/operations";

let value: ListPricingRatesEmbedded = {
  pricingRates: [
    {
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
    },
  ],
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `pricingRates`                                                     | [operations.PricingRate](../../models/operations/pricingrate.md)[] | :heavy_check_mark:                                                 | A list of pricing rates.                                           |