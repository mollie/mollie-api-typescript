# ListEntityDisputeReason

Details about the dispute reason.

## Example Usage

```typescript
import { ListEntityDisputeReason } from "mollie-api-typescript/models";

let value: ListEntityDisputeReason = {
  code: "4855",
  description: "Goods or services not provided or not as described",
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                | Example                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `code`                                                     | *string*                                                   | :heavy_minus_sign:                                         | The reason code received from the payment method provider. | 4855                                                       |
| `description`                                              | *string*                                                   | :heavy_minus_sign:                                         | A human-readable description of the dispute reason.        | Goods or services not provided or not as described         |