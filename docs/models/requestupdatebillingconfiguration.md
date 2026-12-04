# RequestUpdateBillingConfiguration

Attach or detach a tax scheme and/or an invoice template to a client's billing configuration. Set a field to
`null` to detach it. At least one of `taxSchemeId` / `invoiceTemplateId` must be present in the request body.

## Example Usage

```typescript
import { RequestUpdateBillingConfiguration } from "mollie-api-typescript/models";

let value: RequestUpdateBillingConfiguration = {
  taxSchemeId: "taxs_y27tcqhafthxeHYn5g9BJ",
  invoiceTemplateId: "invt_y27tcqhafthxeHYn5g9BJ",
};
```

## Fields

| Field                                                                                                                                                 | Type                                                                                                                                                  | Required                                                                                                                                              | Description                                                                                                                                           | Example                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `taxSchemeId`                                                                                                                                         | *string*                                                                                                                                              | :heavy_minus_sign:                                                                                                                                    | The identifier of the tax scheme to attach to this client's billing configuration. Pass `null` to detach the<br/>client's current tax scheme.         | taxs_y27tcqhafthxeHYn5g9BJ                                                                                                                            |
| `invoiceTemplateId`                                                                                                                                   | *string*                                                                                                                                              | :heavy_minus_sign:                                                                                                                                    | The identifier of the invoice template to attach to this client's billing configuration. Pass `null` to<br/>detach the client's current invoice template. | invt_y27tcqhafthxeHYn5g9BJ                                                                                                                            |