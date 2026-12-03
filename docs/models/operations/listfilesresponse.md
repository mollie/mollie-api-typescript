# ListFilesResponse

## Example Usage

```typescript
import { ListFilesResponse } from "mollie-api-typescript/models/operations";

let value: ListFilesResponse = {
  result: {
    embedded: {
      files: [
        {
          resource: "file",
          id: "file_1A2B3C4D5E",
          mode: "live",
          createdAt: "2024-03-20T09:13:37+00:00",
          expiresAt: "2024-02-12T12:13:35.0Z",
          filename: "shipping-receipt.pdf",
          sizeInBytes: 8429,
          purpose: "dispute-evidence",
          profileId: "pfl_5B8cwPMGnU",
          status: "accepted",
          statusReason: "The file has been accepted as valid evidence.",
          links: {
            self: {
              href: "https://...",
              type: "application/hal+json",
            },
          },
        },
      ],
    },
    count: 5,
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

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `result`                                                                             | [operations.ListFilesResponseBody](../../models/operations/listfilesresponsebody.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |