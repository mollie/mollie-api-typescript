# ListInvoiceTemplatesEmbedded

## Example Usage

```typescript
import { ListInvoiceTemplatesEmbedded } from "mollie-api-typescript/models/operations";

let value: ListInvoiceTemplatesEmbedded = {
  invoiceTemplates: [
    {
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
      },
    },
  ],
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `invoiceTemplates`                                                              | [models.ListEntityInvoiceTemplate](../../models/listentityinvoicetemplate.md)[] | :heavy_check_mark:                                                              | A list of invoice template objects.                                             |