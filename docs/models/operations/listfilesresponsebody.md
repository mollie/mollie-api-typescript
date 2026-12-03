# ListFilesResponseBody

A list of file objects.

## Example Usage

```typescript
import { ListFilesResponseBody } from "mollie-api-typescript/models/operations";

let value: ListFilesResponseBody = {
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
};
```

## Fields

| Field                                                                                                                                                                                                                                                                     | Type                                                                                                                                                                                                                                                                      | Required                                                                                                                                                                                                                                                                  | Description                                                                                                                                                                                                                                                               | Example                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `embedded`                                                                                                                                                                                                                                                                | [operations.ListFilesEmbedded](../../models/operations/listfilesembedded.md)                                                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                                                                                        | N/A                                                                                                                                                                                                                                                                       |                                                                                                                                                                                                                                                                           |
| `count`                                                                                                                                                                                                                                                                   | *number*                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                        | The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result<br/>as well.<br/><br/>The maximum number of items per result set is controlled by the `limit` property provided in the request. The default<br/>limit is 50 items. | 5                                                                                                                                                                                                                                                                         |
| `links`                                                                                                                                                                                                                                                                   | [models.ListLinks](../../models/listlinks.md)                                                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                                                                        | Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.                                                                                                                                                            |                                                                                                                                                                                                                                                                           |