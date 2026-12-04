# ListEntityTaxSchemeTransactionFees

The VAT configuration for the `transactionFees` group of billable variants.

## Example Usage

```typescript
import { ListEntityTaxSchemeTransactionFees } from "mollie-api-typescript/models";

let value: ListEntityTaxSchemeTransactionFees = {
  description: "Exempt due to reverse charge.",
  vat: {
    treatment: "standard",
    rate: "21",
  },
};
```

## Fields

| Field                                                                                                   | Type                                                                                                    | Required                                                                                                | Description                                                                                             | Example                                                                                                 |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `description`                                                                                           | *string*                                                                                                | :heavy_minus_sign:                                                                                      | An optional note explaining this group's VAT configuration, for example the reason for a tax exemption. | Exempt due to reverse charge.                                                                           |
| `vat`                                                                                                   | [models.ListEntityTaxSchemeVat](../models/listentitytaxschemevat.md)                                    | :heavy_check_mark:                                                                                      | The VAT rules applied to this group of billable variants.                                               |                                                                                                         |