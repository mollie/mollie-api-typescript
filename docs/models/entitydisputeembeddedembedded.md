# EntityDisputeEmbeddedEmbedded

An object with the embedded resources you requested via the `embed` query string parameter. Only present
when the `embed` parameter was used.

## Example Usage

```typescript
import { EntityDisputeEmbeddedEmbedded } from "mollie-api-typescript/models";

let value: EntityDisputeEmbeddedEmbedded = {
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
    outcomeDetails: "The dispute was resolved in favor of the merchant.",
    createdAt: "2024-03-20T09:13:37+00:00",
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                    | Type                                                                                                                                                                                                                                                     | Required                                                                                                                                                                                                                                                 | Description                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `evidence`                                                                                                                                                                                                                                               | [models.EntityDisputeEmbeddedEvidence](../models/entitydisputeembeddedevidence.md)[]                                                                                                                                                                     | :heavy_minus_sign:                                                                                                                                                                                                                                       | Evidence files submitted by the customer or supplied by the payment method provider.<br/><br/>Every file download link is single-use and expires 10 minutes after this response was generated. Fetch the<br/>dispute again with `embed=evidence` to get fresh links. |
| `resolution`                                                                                                                                                                                                                                             | [models.EntityDisputeResolution](../models/entitydisputeresolution.md)                                                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                                                                                                                       | N/A                                                                                                                                                                                                                                                      |