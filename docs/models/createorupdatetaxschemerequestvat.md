# CreateOrUpdateTaxSchemeRequestVat

The VAT rules applied to this group of billable variants.

## Example Usage

```typescript
import { CreateOrUpdateTaxSchemeRequestVat } from "mollie-api-typescript/models";

let value: CreateOrUpdateTaxSchemeRequestVat = {
  treatment: "standard",
  rate: "21",
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        | Example                                                                                            |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `treatment`                                                                                        | [models.TaxSchemeVatTreatment](../models/taxschemevattreatment.md)                                 | :heavy_minus_sign:                                                                                 | The VAT situation applied to this group of billable variants. Defaults to `standard` when omitted. | standard                                                                                           |
| `rate`                                                                                             | *string*                                                                                           | :heavy_check_mark:                                                                                 | The VAT rate as a numeric string, with up to two decimal places.                                   | 21                                                                                                 |