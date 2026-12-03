# CreateDefenseRequestEvidence

## Example Usage

```typescript
import { CreateDefenseRequestEvidence } from "mollie-api-typescript/models";

let value: CreateDefenseRequestEvidence = {
  fileId: "file_1A2B3C4D5E",
  description: "Shipping confirmation",
  type: "shipping-proof",
};
```

## Fields

| Field                                               | Type                                                | Required                                            | Description                                         | Example                                             |
| --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| `fileId`                                            | *string*                                            | :heavy_check_mark:                                  | The ID of an uploaded evidence file.                | file_1A2B3C4D5E                                     |
| `description`                                       | *string*                                            | :heavy_minus_sign:                                  | A short description of the evidence.                | Shipping confirmation                               |
| `type`                                              | [models.EvidenceType](../models/evidencetype.md)    | :heavy_check_mark:                                  | The type of evidence attached to a dispute defense. | shipping-proof                                      |