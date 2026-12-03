# ListEntityDisputeDefenseEvidence

## Example Usage

```typescript
import { ListEntityDisputeDefenseEvidence } from "mollie-api-typescript/models";

let value: ListEntityDisputeDefenseEvidence = {
  fileId: "file_1A2B3C4D5E",
  description: "Shipping confirmation",
  type: "shipping-proof",
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      | Example                                                          |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `fileId`                                                         | *string*                                                         | :heavy_check_mark:                                               | N/A                                                              | file_1A2B3C4D5E                                                  |
| `description`                                                    | *string*                                                         | :heavy_minus_sign:                                               | Description of the evidence.                                     | Shipping confirmation                                            |
| `type`                                                           | [models.EvidenceTypeResponse](../models/evidencetyperesponse.md) | :heavy_check_mark:                                               | The type of evidence attached to a dispute defense.              | shipping-proof                                                   |