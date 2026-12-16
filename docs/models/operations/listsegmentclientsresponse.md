# ListSegmentClientsResponse

## Example Usage

```typescript
import { ListSegmentClientsResponse } from "mollie-api-typescript/models/operations";

let value: ListSegmentClientsResponse = {
  result: {
    count: 5,
    embedded: {
      clients: [],
    },
    links: {
      self: {
        href: "https://...",
        type: "application/hal+json",
      },
      previous: {
        href: "https://...",
        type: "application/hal+json",
      },
      next: {
        href: "https://...",
        type: "application/hal+json",
      },
      documentation: {
        href: "https://...",
        type: "application/hal+json",
      },
    },
  },
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `result`                                                                                               | [operations.ListSegmentClientsResponseBody](../../models/operations/listsegmentclientsresponsebody.md) | :heavy_check_mark:                                                                                     | N/A                                                                                                    |