# CreateDefenseRequest

## Example Usage

```typescript
import { CreateDefenseRequest } from "mollie-api-typescript/models";

let value: CreateDefenseRequest = {
  description: "Customer received the product and used it before disputing.",
  evidence: [
    {
      fileId: "file_1A2B3C4D5E",
      description: "Shipping confirmation",
      type: "shipping-proof",
    },
  ],
};
```

## Fields

| Field                                                                                                 | Type                                                                                                  | Required                                                                                              | Description                                                                                           | Example                                                                                               |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `description`                                                                                         | *string*                                                                                              | :heavy_minus_sign:                                                                                    | Additional information about the defense.                                                             | Customer received the product and used it before disputing.                                           |
| `evidence`                                                                                            | [models.CreateDefenseRequestEvidence](../models/createdefenserequestevidence.md)[]                    | :heavy_check_mark:                                                                                    | N/A                                                                                                   | [<br/>{<br/>"fileId": "file_1A2B3C4D5E",<br/>"description": "Shipping confirmation",<br/>"type": "shipping-proof"<br/>}<br/>] |