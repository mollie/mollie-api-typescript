# ListDisputesEmbedded

## Example Usage

```typescript
import { ListDisputesEmbedded } from "mollie-api-typescript/models/operations";

let value: ListDisputesEmbedded = {
  disputes: [
    {
      resource: "dispute",
      id: "dsp_5B8cwPMGnU",
      mode: "live",
      createdAt: "2024-03-20T09:13:37+00:00",
      updatedAt: new Date("2026-01-15T10:30:00Z"),
      responseDueBefore: new Date("2024-02-12T12:13:35.0Z"),
      reason: {
        code: "4855",
        description: "Goods or services not provided or not as described",
      },
      status: "response-required",
      amount: {
        currency: "EUR",
        value: "10.00",
      },
      paymentId: "tr_5B8cwPMGnU",
      links: {
        self: {
          href: "https://...",
          type: "application/hal+json",
        },
        payment: {
          href: "https://...",
          type: "application/hal+json",
        },
        defenses: {
          href: "https://...",
          type: "application/hal+json",
        },
      },
    },
  ],
};
```

## Fields

| Field                                                           | Type                                                            | Required                                                        | Description                                                     |
| --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| `disputes`                                                      | [models.ListEntityDispute](../../models/listentitydispute.md)[] | :heavy_minus_sign:                                              | An array of dispute objects.                                    |