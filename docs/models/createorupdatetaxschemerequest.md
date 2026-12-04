# CreateOrUpdateTaxSchemeRequest

## Example Usage

```typescript
import { CreateOrUpdateTaxSchemeRequest } from "mollie-api-typescript/models";

let value: CreateOrUpdateTaxSchemeRequest = {
  transactionFees: {
    description: "Exempt due to reverse charge.",
    vat: {
      treatment: "standard",
      rate: "21",
    },
  },
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `transactionFees`                                                                                                  | [models.CreateOrUpdateTaxSchemeRequestTransactionFees](../models/createorupdatetaxschemerequesttransactionfees.md) | :heavy_check_mark:                                                                                                 | The VAT configuration for billable transaction fees.                                                               |