# ListInvoiceTemplatesResponse

## Example Usage

```typescript
import { ListInvoiceTemplatesResponse } from "mollie-api-typescript/models/operations";

let value: ListInvoiceTemplatesResponse = {
  result: {
    count: 5,
    embedded: {
      invoiceTemplates: [],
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

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                   | [operations.ListInvoiceTemplatesResponseBody](../../models/operations/listinvoicetemplatesresponsebody.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |