# ListPaymentDisputesResponseBody

A list of disputes linked to the payment.

## Example Usage

```typescript
import { ListPaymentDisputesResponseBody } from "mollie-api-typescript/models/operations";

let value: ListPaymentDisputesResponseBody = {
  count: 5,
  embedded: {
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
        embedded: {
          evidence: [
            {
              resource: "evidence",
              type: "file",
              id: "dspe_abc123",
              fileId: "file_1A2B3C4D5E",
              description: "Screenshot of the delivery confirmation",
              links: {
                download: {
                  href:
                    "https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345",
                  type: "application/pdf",
                  expiresAt: new Date("2026-01-15T10:40:00Z"),
                },
              },
            },
          ],
          resolution: {
            resource: "dispute-resolution",
            id: "dspr_5B8cwPMGnU6qLbRvo7qEZo",
            type: "loss-accepted",
            outcome: "LOST",
            outcomeDetails:
              "The dispute was resolved in favor of the merchant.",
            createdAt: "2024-03-20T09:13:37+00:00",
          },
        },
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
          documentation: {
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
};
```

## Fields

| Field                                                                                                                                                                                                                                                                     | Type                                                                                                                                                                                                                                                                      | Required                                                                                                                                                                                                                                                                  | Description                                                                                                                                                                                                                                                               | Example                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `count`                                                                                                                                                                                                                                                                   | *number*                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                        | The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result<br/>as well.<br/><br/>The maximum number of items per result set is controlled by the `limit` property provided in the request. The default<br/>limit is 50 items. | 5                                                                                                                                                                                                                                                                         |
| `embedded`                                                                                                                                                                                                                                                                | [operations.ListPaymentDisputesEmbedded](../../models/operations/listpaymentdisputesembedded.md)                                                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                                                                                                        | N/A                                                                                                                                                                                                                                                                       |                                                                                                                                                                                                                                                                           |
| `links`                                                                                                                                                                                                                                                                   | [models.ListLinks](../../models/listlinks.md)                                                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                                                                        | Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.                                                                                                                                                            |                                                                                                                                                                                                                                                                           |