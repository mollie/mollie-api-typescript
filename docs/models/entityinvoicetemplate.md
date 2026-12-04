# EntityInvoiceTemplate

## Example Usage

```typescript
import { EntityInvoiceTemplate } from "mollie-api-typescript/models";

let value: EntityInvoiceTemplate = {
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
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      | Example                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                                       | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | Indicates the response contains an invoice template object. Will always contain the string `invoice-template`<br/>for this endpoint. | invoice-template                                                                                                                 |
| `id`                                                                                                                             | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | The identifier uniquely referring to this invoice template. Mollie assigns this identifier at invoice template<br/>creation time. | invt_y27tcqhafthxeHYn5g9BJ                                                                                                       |
| `name`                                                                                                                           | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | A name to help identify this invoice template.                                                                                   | Default Dutch Invoice                                                                                                            |
| `locale`                                                                                                                         | [models.InvoiceTemplateLocaleResponse](../models/invoicetemplatelocaleresponse.md)                                               | :heavy_check_mark:                                                                                                               | The locale used for invoices generated with this template.                                                                       | nl_NL                                                                                                                            |
| `memo`                                                                                                                           | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | A memo shown on the invoice for invoices generated with this template.                                                           | Thank you for your business.                                                                                                     |
| `deliveryMethods`                                                                                                                | [models.InvoiceTemplateDeliveryMethodResponse](../models/invoicetemplatedeliverymethodresponse.md)[]                             | :heavy_check_mark:                                                                                                               | The delivery methods used to send invoices generated with this template. Both `email` and `e-invoice` can be<br/>requested together. | [<br/>"email"<br/>]                                                                                                              |
| `links`                                                                                                                          | [models.EntityInvoiceTemplateLinks](../models/entityinvoicetemplatelinks.md)                                                     | :heavy_check_mark:                                                                                                               | An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.                                |                                                                                                                                  |