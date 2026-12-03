# ListDefensesResponse

## Example Usage

```typescript
import { ListDefensesResponse } from "mollie-api-typescript/models/operations";

let value: ListDefensesResponse = {
  result: {
    count: 5,
    embedded: {
      disputeDefenses: [
        {
          resource: "dispute-defense",
          id: "dspd_5B8cwPMGnU6qLbRvo7qEZo",
          mode: "live",
          createdAt: "2024-03-20T09:13:37+00:00",
          submitter: "me",
          status: "pending",
          description:
            "Customer received the product and used it for several weeks",
          evidence: [
            {
              fileId: "file_1A2B3C4D5E",
              description: "Shipping confirmation",
              type: "shipping-proof",
            },
          ],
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

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `result`                                                                                   | [operations.ListDefensesResponseBody](../../models/operations/listdefensesresponsebody.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |