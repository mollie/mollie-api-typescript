# ListEntityPartnerClientLinks

## Example Usage

```typescript
import { ListEntityPartnerClientLinks } from "mollie-api-typescript/models";

let value: ListEntityPartnerClientLinks = {
  dashboard: {
    href: "https://...",
    type: "application/hal+json",
  },
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `dashboard`                                          | [models.Url](../models/url.md)                       | :heavy_minus_sign:                                   | The URL to view this client in the Mollie Dashboard. |