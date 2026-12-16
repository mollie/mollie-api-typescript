# ListPartnerClientsResponse

## Example Usage

```typescript
import { ListPartnerClientsResponse } from "mollie-api-typescript/models/operations";

let value: ListPartnerClientsResponse = {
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
| `result`                                                                                               | [operations.ListPartnerClientsResponseBody](../../models/operations/listpartnerclientsresponsebody.md) | :heavy_check_mark:                                                                                     | N/A                                                                                                    |