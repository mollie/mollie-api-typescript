# EntityDispute

## Example Usage

```typescript
import { EntityDispute } from "mollie-api-typescript/models";

let value: EntityDispute = {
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
    documentation: {
      href: "https://...",
      type: "application/hal+json",
    },
  },
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                | Example                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                                 | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.              | dispute                                                                                                                    |
| `id`                                                                                                                       | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        | dsp_5B8cwPMGnU                                                                                                             |
| `mode`                                                                                                                     | [models.Mode](../models/mode.md)                                                                                           | :heavy_check_mark:                                                                                                         | Whether this entity was created in live mode or in test mode.                                                              | live                                                                                                                       |
| `createdAt`                                                                                                                | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.                      | 2024-03-20T09:13:37+00:00                                                                                                  |
| `updatedAt`                                                                                                                | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                              | :heavy_check_mark:                                                                                                         | The timestamp of the latest accepted update to the dispute.                                                                | 2026-01-15T10:30:00Z                                                                                                       |
| `responseDueBefore`                                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                              | :heavy_check_mark:                                                                                                         | The deadline by which a response to the dispute is expected, in<br/>[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. | 2024-02-12T12:13:35.0Z                                                                                                     |
| `reason`                                                                                                                   | [models.EntityDisputeReason](../models/entitydisputereason.md)                                                             | :heavy_check_mark:                                                                                                         | Details about the dispute reason.                                                                                          |                                                                                                                            |
| `status`                                                                                                                   | [models.EntityDisputeStatus](../models/entitydisputestatus.md)                                                             | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        | response-required                                                                                                          |
| `amount`                                                                                                                   | [models.Amount](../models/amount.md)                                                                                       | :heavy_check_mark:                                                                                                         | In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.                          |                                                                                                                            |
| `paymentId`                                                                                                                | *string*                                                                                                                   | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        | tr_5B8cwPMGnU                                                                                                              |
| `links`                                                                                                                    | [models.EntityDisputeLinks](../models/entitydisputelinks.md)                                                               | :heavy_check_mark:                                                                                                         | An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a<br/>`type` field. |                                                                                                                            |