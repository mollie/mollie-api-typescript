# EntityBillingConfiguration

The billing configuration is a singleton resource: every client has exactly one instance, reflecting the
platform's invoicing setup for that client. It has no identifier of its own — its lifecycle is tied to the
parent client.

## Example Usage

```typescript
import { EntityBillingConfiguration } from "mollie-api-typescript/models";

let value: EntityBillingConfiguration = {
  taxSchemeId: "taxs_y27tcqhafthxeHYn5g9BJ",
  invoiceTemplateId: "invt_y27tcqhafthxeHYn5g9BK",
  embedded: {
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
  },
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `taxSchemeId`                                                                                  | *string*                                                                                       | :heavy_check_mark:                                                                             | The identifier of the tax scheme attached to this client, or `null` if none is attached.       | taxs_y27tcqhafthxeHYn5g9BJ                                                                     |
| `invoiceTemplateId`                                                                            | *string*                                                                                       | :heavy_check_mark:                                                                             | The identifier of the invoice template attached to this client, or `null` if none is attached. | invt_y27tcqhafthxeHYn5g9BK                                                                     |
| `embedded`                                                                                     | [models.EntityBillingConfigurationEmbedded](../models/entitybillingconfigurationembedded.md)   | :heavy_minus_sign:                                                                             | Objects embedded via the `_embed` query string parameter, if requested and present.            |                                                                                                |