# UpdatePricingRateRequest

## Example Usage

```typescript
import { UpdatePricingRateRequest } from "mollie-api-typescript/models";

let value: UpdatePricingRateRequest = {
  variableRate: "2.50",
  fixedRate: {
    currency: "EUR",
    value: "10.00",
  },
};
```

## Fields

| Field                                                                                                                           | Type                                                                                                                            | Required                                                                                                                        | Description                                                                                                                     | Example                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `variableRate`                                                                                                                  | *string*                                                                                                                        | :heavy_check_mark:                                                                                                              | The variable fee to charge per transaction, as a percentage of the transaction amount (0-100), VAT-inclusive.<br/>Up to 2 decimals. | 2.50                                                                                                                            |
| `fixedRate`                                                                                                                     | [models.Amount](../models/amount.md)                                                                                            | :heavy_check_mark:                                                                                                              | N/A                                                                                                                             |                                                                                                                                 |