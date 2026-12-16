# ListSegmentClientsEmbedded

## Example Usage

```typescript
import { ListSegmentClientsEmbedded } from "mollie-api-typescript/models/operations";

let value: ListSegmentClientsEmbedded = {
  clients: [
    {
      resource: "client",
      id: "org_1234567",
    },
  ],
};
```

## Fields

| Field                                                               | Type                                                                | Required                                                            | Description                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `clients`                                                           | [models.EntitySegmentClient](../../models/entitysegmentclient.md)[] | :heavy_check_mark:                                                  | A list of clients assigned to this pricing segment.                 |