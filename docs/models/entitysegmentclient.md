# EntitySegmentClient

A client organization assigned to a pricing segment.

## Example Usage

```typescript
import { EntitySegmentClient } from "mollie-api-typescript/models";

let value: EntitySegmentClient = {
  resource: "client",
  id: "org_1234567",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    | Example                                                                        |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `resource`                                                                     | *string*                                                                       | :heavy_check_mark:                                                             | Indicates the response contains a client object. Will always contain `client`. | client                                                                         |
| `id`                                                                           | *string*                                                                       | :heavy_check_mark:                                                             | The identifier of the client organization.                                     | org_1234567                                                                    |