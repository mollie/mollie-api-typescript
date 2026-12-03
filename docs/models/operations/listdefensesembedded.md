# ListDefensesEmbedded

## Example Usage

```typescript
import { ListDefensesEmbedded } from "mollie-api-typescript/models/operations";

let value: ListDefensesEmbedded = {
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
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `disputeDefenses`                                                             | [models.ListEntityDisputeDefense](../../models/listentitydisputedefense.md)[] | :heavy_minus_sign:                                                            | An array of dispute defense objects.                                          |