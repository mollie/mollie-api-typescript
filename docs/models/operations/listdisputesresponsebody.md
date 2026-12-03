# ListDisputesResponseBody

A list of dispute objects.

## Example Usage

```typescript
import { ListDisputesResponseBody } from "mollie-api-typescript/models/operations";

let value: ListDisputesResponseBody = {
  count: 5,
  updatedUntil: new Date("2026-01-15T11:00:00Z"),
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
| `updatedUntil`                                                                                                                                                                                                                                                            | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                                                                        | The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list<br/>requests.                                                                                                                                                             | 2026-01-15T11:00:00Z                                                                                                                                                                                                                                                      |
| `embedded`                                                                                                                                                                                                                                                                | [operations.ListDisputesEmbedded](../../models/operations/listdisputesembedded.md)                                                                                                                                                                                        | :heavy_minus_sign:                                                                                                                                                                                                                                                        | N/A                                                                                                                                                                                                                                                                       |                                                                                                                                                                                                                                                                           |
| `links`                                                                                                                                                                                                                                                                   | [models.ListLinks](../../models/listlinks.md)                                                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                                                                        | Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.                                                                                                                                                            |                                                                                                                                                                                                                                                                           |