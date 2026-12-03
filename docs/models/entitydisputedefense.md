# EntityDisputeDefense

## Example Usage

```typescript
import { EntityDisputeDefense } from "mollie-api-typescript/models";

let value: EntityDisputeDefense = {
  resource: "dispute-defense",
  id: "dspd_5B8cwPMGnU6qLbRvo7qEZo",
  mode: "live",
  createdAt: "2024-03-20T09:13:37+00:00",
  submitter: "me",
  status: "pending",
  description: "Customer received the product and used it for several weeks",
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
    documentation: {
      href: "https://...",
      type: "application/hal+json",
    },
  },
};
```

## Fields

| Field                                                                                                                           | Type                                                                                                                            | Required                                                                                                                        | Description                                                                                                                     | Example                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                                      | *string*                                                                                                                        | :heavy_check_mark:                                                                                                              | Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`<br/>for this endpoint. | dispute-defense                                                                                                                 |
| `id`                                                                                                                            | *string*                                                                                                                        | :heavy_check_mark:                                                                                                              | N/A                                                                                                                             | dspd_5B8cwPMGnU6qLbRvo7qEZo                                                                                                     |
| `mode`                                                                                                                          | [models.Mode](../models/mode.md)                                                                                                | :heavy_check_mark:                                                                                                              | Whether this entity was created in live mode or in test mode.                                                                   | live                                                                                                                            |
| `createdAt`                                                                                                                     | *string*                                                                                                                        | :heavy_check_mark:                                                                                                              | The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.                           | 2024-03-20T09:13:37+00:00                                                                                                       |
| `submitter`                                                                                                                     | [models.EntityDisputeDefenseSubmitter](../models/entitydisputedefensesubmitter.md)                                              | :heavy_check_mark:                                                                                                              | N/A                                                                                                                             | me                                                                                                                              |
| `status`                                                                                                                        | [models.EntityDisputeDefenseStatus](../models/entitydisputedefensestatus.md)                                                    | :heavy_check_mark:                                                                                                              | N/A                                                                                                                             | pending                                                                                                                         |
| `description`                                                                                                                   | *string*                                                                                                                        | :heavy_minus_sign:                                                                                                              | Additional information provided with the defense.                                                                               | Customer received the product and used it for several weeks                                                                     |
| `evidence`                                                                                                                      | [models.EntityDisputeDefenseEvidence](../models/entitydisputedefenseevidence.md)[]                                              | :heavy_check_mark:                                                                                                              | Evidence files attached to the defense. A defense can contain up to 50 items.                                                   | [<br/>{<br/>"fileId": "file_1A2B3C4D5E",<br/>"description": "Shipping confirmation",<br/>"type": "shipping-proof"<br/>}<br/>]   |
| `links`                                                                                                                         | [models.EntityDisputeDefenseLinks](../models/entitydisputedefenselinks.md)                                                      | :heavy_check_mark:                                                                                                              | An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`<br/>and a `type` field. |                                                                                                                                 |