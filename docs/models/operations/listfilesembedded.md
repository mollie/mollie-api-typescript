# ListFilesEmbedded

## Example Usage

```typescript
import { ListFilesEmbedded } from "mollie-api-typescript/models/operations";

let value: ListFilesEmbedded = {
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
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `files`                                                   | [models.ListEntityFile](../../models/listentityfile.md)[] | :heavy_minus_sign:                                        | N/A                                                       |