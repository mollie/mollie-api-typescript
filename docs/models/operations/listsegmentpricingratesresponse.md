# ListSegmentPricingRatesResponse

## Example Usage

```typescript
import { ListSegmentPricingRatesResponse } from "mollie-api-typescript/models/operations";

let value: ListSegmentPricingRatesResponse = {
  result: {
    count: 5,
    embedded: {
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

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                         | [operations.ListSegmentPricingRatesResponseBody](../../models/operations/listsegmentpricingratesresponsebody.md) | :heavy_check_mark:                                                                                               | N/A                                                                                                              |