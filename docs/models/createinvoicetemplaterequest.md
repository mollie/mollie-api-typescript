# CreateInvoiceTemplateRequest

## Example Usage

```typescript
import { CreateInvoiceTemplateRequest } from "mollie-api-typescript/models";

let value: CreateInvoiceTemplateRequest = {
  name: "Default Dutch Invoice",
  locale: "nl_NL",
  memo: "Thank you for your business.",
  deliveryMethods: [
    "email",
  ],
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      | Example                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                                           | *string*                                                                                                                         | :heavy_check_mark:                                                                                                               | A name to help identify this invoice template.                                                                                   | Default Dutch Invoice                                                                                                            |
| `locale`                                                                                                                         | [models.InvoiceTemplateLocale](../models/invoicetemplatelocale.md)                                                               | :heavy_check_mark:                                                                                                               | The locale used for invoices generated with this template.                                                                       | nl_NL                                                                                                                            |
| `memo`                                                                                                                           | *string*                                                                                                                         | :heavy_minus_sign:                                                                                                               | A memo shown on the invoice for invoices generated with this template.                                                           | Thank you for your business.                                                                                                     |
| `deliveryMethods`                                                                                                                | [models.InvoiceTemplateDeliveryMethod](../models/invoicetemplatedeliverymethod.md)[]                                             | :heavy_check_mark:                                                                                                               | The delivery methods used to send invoices generated with this template. Both `email` and `e-invoice` can be<br/>requested together. | [<br/>"email"<br/>]                                                                                                              |