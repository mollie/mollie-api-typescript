# EntityFile

## Example Usage

```typescript
import { EntityFile } from "mollie-api-typescript/models";

let value: EntityFile = {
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
    documentation: {
      href: "https://...",
      type: "application/hal+json",
    },
  },
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          | Example                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                           | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | Indicates the response contains a file object. Will always contain the string `file` for this endpoint.              | file                                                                                                                 |
| `id`                                                                                                                 | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  | file_1A2B3C4D5E                                                                                                      |
| `mode`                                                                                                               | [models.Mode](../models/mode.md)                                                                                     | :heavy_check_mark:                                                                                                   | Whether this entity was created in live mode or in test mode.                                                        | live                                                                                                                 |
| `createdAt`                                                                                                          | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.                | 2024-03-20T09:13:37+00:00                                                                                            |
| `expiresAt`                                                                                                          | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.                | 2024-02-12T12:13:35.0Z                                                                                               |
| `filename`                                                                                                           | *string*                                                                                                             | :heavy_check_mark:                                                                                                   | The original filename.                                                                                               | shipping-receipt.pdf                                                                                                 |
| `sizeInBytes`                                                                                                        | *number*                                                                                                             | :heavy_check_mark:                                                                                                   | File size in bytes.                                                                                                  | 8429                                                                                                                 |
| `purpose`                                                                                                            | [models.Purpose](../models/purpose.md)                                                                               | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  | dispute-evidence                                                                                                     |
| `profileId`                                                                                                          | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | The identifier referring to the [profile](get-profile) this entity belongs to.                                       | pfl_5B8cwPMGnU                                                                                                       |
| `status`                                                                                                             | [models.EntityFileStatus](../models/entityfilestatus.md)                                                             | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  | accepted                                                                                                             |
| `statusReason`                                                                                                       | *string*                                                                                                             | :heavy_minus_sign:                                                                                                   | A more detailed explanation of the file's status.<br/><br/>It will be `null` when the status is `pending` or `accepted`. | The file has been accepted as valid evidence.                                                                        |
| `links`                                                                                                              | [models.EntityFileLinks](../models/entityfilelinks.md)                                                               | :heavy_check_mark:                                                                                                   | An object with several URL objects relevant to the file. Every URL object will contain an `href` and a<br/>`type` field. |                                                                                                                      |