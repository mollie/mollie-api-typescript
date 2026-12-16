# ListClientPricingRatesResponseBody

A list of the client's effective pricing rates.

## Example Usage

```typescript
import { ListClientPricingRatesResponseBody } from "mollie-api-typescript/models/operations";

let value: ListClientPricingRatesResponseBody = {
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
};
```

## Fields

| Field                                                                                                                                                                                                                                                                     | Type                                                                                                                                                                                                                                                                      | Required                                                                                                                                                                                                                                                                  | Description                                                                                                                                                                                                                                                               | Example                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `count`                                                                                                                                                                                                                                                                   | *number*                                                                                                                                                                                                                                                                  | :heavy_check_mark:                                                                                                                                                                                                                                                        | The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result<br/>as well.<br/><br/>The maximum number of items per result set is controlled by the `limit` property provided in the request. The default<br/>limit is 50 items. | 5                                                                                                                                                                                                                                                                         |
| `embedded`                                                                                                                                                                                                                                                                | [operations.ListClientPricingRatesEmbedded](../../models/operations/listclientpricingratesembedded.md)                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                                                                                                                        | N/A                                                                                                                                                                                                                                                                       |                                                                                                                                                                                                                                                                           |
| `links`                                                                                                                                                                                                                                                                   | [models.ListLinks](../../models/listlinks.md)                                                                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                                                                        | Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.                                                                                                                                                            |                                                                                                                                                                                                                                                                           |