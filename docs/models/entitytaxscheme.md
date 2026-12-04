# EntityTaxScheme

## Example Usage

```typescript
import { EntityTaxScheme } from "mollie-api-typescript/models";

let value: EntityTaxScheme = {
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
};
```

## Fields

| Field                                                                                                               | Type                                                                                                                | Required                                                                                                            | Description                                                                                                         | Example                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                          | *string*                                                                                                            | :heavy_check_mark:                                                                                                  | Indicates the response contains a tax scheme object. Will always contain the string `tax-scheme` for this<br/>endpoint. | tax-scheme                                                                                                          |
| `id`                                                                                                                | *string*                                                                                                            | :heavy_check_mark:                                                                                                  | The identifier uniquely referring to this tax scheme. Mollie assigns this identifier at tax scheme creation<br/>time. | taxs_y27tcqhafthxeHYn5g9BJ                                                                                          |
| `transactionFees`                                                                                                   | [models.EntityTaxSchemeTransactionFees](../models/entitytaxschemetransactionfees.md)                                | :heavy_check_mark:                                                                                                  | The VAT configuration for the `transactionFees` group of billable variants.                                         |                                                                                                                     |
| `links`                                                                                                             | [models.EntityTaxSchemeLinks](../models/entitytaxschemelinks.md)                                                    | :heavy_check_mark:                                                                                                  | An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.                   |                                                                                                                     |