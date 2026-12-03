# ListEntityFileLinks

An object with several URL objects relevant to the file. Every URL object will contain an `href` and a
`type` field.

## Example Usage

```typescript
import { ListEntityFileLinks } from "mollie-api-typescript/models";

let value: ListEntityFileLinks = {
  self: {
    href: "https://...",
    type: "application/hal+json",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `self`                                                                                     | [models.Url](../models/url.md)                                                             | :heavy_minus_sign:                                                                         | In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field. |