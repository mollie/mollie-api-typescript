# ListTaxSchemesResponse

## Example Usage

```typescript
import { ListTaxSchemesResponse } from "mollie-api-typescript/models/operations";

let value: ListTaxSchemesResponse = {
  result: {
    count: 5,
    embedded: {
      taxSchemes: [
        {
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

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `result`                                                                                       | [operations.ListTaxSchemesResponseBody](../../models/operations/listtaxschemesresponsebody.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |