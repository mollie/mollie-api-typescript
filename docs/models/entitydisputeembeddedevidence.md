# EntityDisputeEmbeddedEvidence

## Example Usage

```typescript
import { EntityDisputeEmbeddedEvidence } from "mollie-api-typescript/models";

let value: EntityDisputeEmbeddedEvidence = {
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
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          | Example                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `resource`                                                                           | *string*                                                                             | :heavy_check_mark:                                                                   | Indicates the item is an evidence object. Will always contain the string `evidence`. | evidence                                                                             |
| `type`                                                                               | *string*                                                                             | :heavy_check_mark:                                                                   | Evidence item type.                                                                  | file                                                                                 |
| `id`                                                                                 | *string*                                                                             | :heavy_check_mark:                                                                   | The identifier uniquely referring to this evidence item.                             | dspe_abc123                                                                          |
| `fileId`                                                                             | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  | file_1A2B3C4D5E                                                                      |
| `description`                                                                        | *string*                                                                             | :heavy_minus_sign:                                                                   | A description supplied by the customer or payment provider.                          | Screenshot of the delivery confirmation                                              |
| `links`                                                                              | [models.EntityDisputeEmbeddedLinks](../models/entitydisputeembeddedlinks.md)         | :heavy_check_mark:                                                                   | N/A                                                                                  |                                                                                      |