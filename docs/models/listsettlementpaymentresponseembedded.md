# ListSettlementPaymentResponseEmbedded

An object with the embedded resources you requested via the `embed` query string parameter. Only present
in the response of Get payment when the `embed` parameter was used; never present on the responses of
Create, Update, or Cancel payment.

## Example Usage

```typescript
import { ListSettlementPaymentResponseEmbedded } from "mollie-api-typescript/models";

let value: ListSettlementPaymentResponseEmbedded = {
  captures: [
    {
      resource: "capture",
      id: "cpt_vytxeTZskVKR7C7WgdSP3d",
      mode: "live",
      description: "Capture for cart #12345",
      amount: {
        currency: "EUR",
        value: "10.00",
      },
      status: "succeeded",
      paymentId: "tr_5B8cwPMGnU",
      shipmentId: "shp_5x4xQJDWGNcY3tKGL7X5J",
      settlementId: "stl_5B8cwPMGnU",
      createdAt: "2024-03-20T09:13:37+00:00",
      links: {
        self: {
          href: "https://...",
          type: "application/hal+json",
        },
        payment: {
          href: "https://...",
          type: "application/hal+json",
        },
        settlement: {
          href: "https://...",
          type: "application/hal+json",
        },
        shipment: {
          href: "https://...",
          type: "application/hal+json",
        },
        documentation: {
          href: "https://...",
          type: "application/hal+json",
        },
      },
    },
  ],
  refunds: [
    {
      resource: "refund",
      id: "re_5B8cwPMGnU",
      mode: "live",
      description: "Refunding a Chess Board",
      amount: {
        currency: "EUR",
        value: "10.00",
      },
      paymentId: "tr_5B8cwPMGnU",
      settlementId: "stl_5B8cwPMGnU",
      status: "queued",
      createdAt: "2024-03-20T09:13:37+00:00",
      externalReference: {
        type: "acquirer-reference",
        id: "123456789012345",
      },
      routingReversals: [
        {
          amount: {
            currency: "EUR",
            value: "10.00",
          },
          source: {
            organizationId: "org_1234567",
          },
        },
      ],
      links: {
        self: {
          href: "https://...",
          type: "application/hal+json",
        },
        payment: {
          href: "https://...",
          type: "application/hal+json",
        },
        settlement: {
          href: "https://...",
          type: "application/hal+json",
        },
        documentation: {
          href: "https://...",
          type: "application/hal+json",
        },
      },
    },
  ],
  chargebacks: [
    {
      resource: "chargeback",
      id: "chb_xFzwUN4ci8HAmSGUACS4J",
      amount: {
        currency: "EUR",
        value: "10.00",
      },
      reason: {
        code: "AC01",
        description: "Account identifier incorrect (i.e. invalid IBAN)",
      },
      paymentId: "tr_5B8cwPMGnU",
      settlementId: "stl_5B8cwPMGnU",
      createdAt: "2024-03-20T09:13:37+00:00",
      reversedAt: "2024-03-21T09:13:37+00:00",
      links: {
        self: {
          href: "https://...",
          type: "application/hal+json",
        },
        payment: {
          href: "https://...",
          type: "application/hal+json",
        },
        settlement: {
          href: "https://...",
          type: "application/hal+json",
        },
        documentation: {
          href: "https://...",
          type: "application/hal+json",
        },
      },
    },
  ],
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `captures`                                                                                    | [models.EntityCaptureResponse](../models/entitycaptureresponse.md)[]                          | :heavy_minus_sign:                                                                            | The captures created for this payment. Only present when `embed=captures` is requested.       |
| `refunds`                                                                                     | [models.EntityRefundResponse](../models/entityrefundresponse.md)[]                            | :heavy_minus_sign:                                                                            | The refunds created for this payment. Only present when `embed=refunds` is requested.         |
| `chargebacks`                                                                                 | [models.EntityChargebackCore](../models/entitychargebackcore.md)[]                            | :heavy_minus_sign:                                                                            | The chargebacks created for this payment. Only present when `embed=chargebacks` is requested. |