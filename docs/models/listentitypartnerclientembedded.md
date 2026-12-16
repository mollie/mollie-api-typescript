# ListEntityPartnerClientEmbedded

## Example Usage

```typescript
import { ListEntityPartnerClientEmbedded } from "mollie-api-typescript/models";

let value: ListEntityPartnerClientEmbedded = {
  organization: {
    resource: "organization",
    id: "org_1234567",
    name: "My Online Store",
    email: "example@mail.com",
    locale: "en_US",
    address: {
      streetAndNumber: "Keizersgracht 126",
      postalCode: "1015 CW",
      city: "Amsterdam",
      country: "NL",
    },
    registrationNumber: "12345678",
    vatNumber: "NL123456789B01",
    vatRegulation: "dutch",
    links: {
      self: {
        href: "https://...",
        type: "application/hal+json",
      },
      dashboard: {
        href: "https://...",
        type: "application/hal+json",
      },
      documentation: {
        href: "https://...",
        type: "application/hal+json",
      },
    },
  },
  onboarding: {
    resource: "onboarding",
    name: "My webshop",
    status: "completed",
    canReceivePayments: true,
    canReceiveSettlements: true,
    signedUpAt: "2023-01-15T13:45:30+00:00",
    links: {
      self: {
        href: "https://...",
        type: "application/hal+json",
      },
      dashboard: {
        href: "https://...",
        type: "application/hal+json",
      },
      organization: {
        href: "https://...",
        type: "application/hal+json",
      },
      documentation: {
        href: "https://...",
        type: "application/hal+json",
      },
    },
  },
  capabilities: [
    {
      resource: "capability",
      name: "payments",
      status: "pending",
      statusReason: "requirement-past-due",
      requirements: [],
    },
  ],
  pricingSegment: {
    resource: "pricing-segment",
    id: "rpst_y27tcqhafthxeHYn5g9AH",
    name: "Amsterdam Bars",
  },
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `organization`                                                                                     | [models.EntityOrganization](../models/entityorganization.md)                                       | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `onboarding`                                                                                       | [models.EntityOnboardingStatus](../models/entityonboardingstatus.md)                               | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `capabilities`                                                                                     | [models.EntityCapability](../models/entitycapability.md)[]                                         | :heavy_minus_sign:                                                                                 | N/A                                                                                                |
| `pricingSegment`                                                                                   | [models.ListEntityPartnerClientPricingSegment](../models/listentitypartnerclientpricingsegment.md) | :heavy_minus_sign:                                                                                 | The pricing segment this client is assigned to. `null` if the client isn't assigned to a segment.  |