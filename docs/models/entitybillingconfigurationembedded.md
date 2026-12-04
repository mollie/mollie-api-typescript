# EntityBillingConfigurationEmbedded

Objects embedded via the `_embed` query string parameter, if requested and present.

## Example Usage

```typescript
import { EntityBillingConfigurationEmbedded } from "mollie-api-typescript/models";

let value: EntityBillingConfigurationEmbedded = {
  taxScheme: {
    resource: "tax-scheme",
    id: "taxs_y27tcqhafthxeHYn5g9BJ",
    transactionFees: {
      description: "Exempt due to reverse charge.",
      vat: {
        treatment: "standard",
        rate: "21",
      },
    },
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
  },
  invoiceTemplate: {
    resource: "invoice-template",
    id: "invt_y27tcqhafthxeHYn5g9BJ",
    name: "Default Dutch Invoice",
    locale: "nl_NL",
    memo: "Thank you for your business.",
    deliveryMethods: [
      "email",
    ],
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
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `taxScheme`                                                        | [models.EntityTaxScheme](../models/entitytaxscheme.md)             | :heavy_minus_sign:                                                 | N/A                                                                |
| `invoiceTemplate`                                                  | [models.EntityInvoiceTemplate](../models/entityinvoicetemplate.md) | :heavy_minus_sign:                                                 | N/A                                                                |