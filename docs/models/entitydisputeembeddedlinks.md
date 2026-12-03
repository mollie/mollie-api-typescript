# EntityDisputeEmbeddedLinks

## Example Usage

```typescript
import { EntityDisputeEmbeddedLinks } from "mollie-api-typescript/models";

let value: EntityDisputeEmbeddedLinks = {
  download: {
    href:
      "https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345",
    type: "application/pdf",
    expiresAt: new Date("2026-01-15T10:40:00Z"),
  },
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `download`                               | [models.Download](../models/download.md) | :heavy_check_mark:                       | N/A                                      |