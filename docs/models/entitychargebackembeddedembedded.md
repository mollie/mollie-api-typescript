# EntityChargebackEmbeddedEmbedded

An object with the embedded resources you requested via the `embed` query string parameter. Only present
when the `embed` parameter was used.

## Example Usage

```typescript
import { EntityChargebackEmbeddedEmbedded } from "mollie-api-typescript/models";
import { RFCDate } from "mollie-api-typescript/types";

let value: EntityChargebackEmbeddedEmbedded = {
  payment: {
    resource: "payment",
    id: "tr_5B8cwPMGnU",
    mode: "live",
    description: "Chess Board",
    amount: {
      currency: "EUR",
      value: "10.00",
    },
    amountRefunded: {
      currency: "EUR",
      value: "10.00",
    },
    amountRemaining: {
      currency: "EUR",
      value: "10.00",
    },
    amountCaptured: {
      currency: "EUR",
      value: "10.00",
    },
    amountChargedBack: {
      currency: "EUR",
      value: "10.00",
    },
    redirectUrl: "https://example.org/redirect",
    cancelUrl: "https://example.org/cancel",
    webhookUrl: "https://example.org/webhooks",
    lines: null,
    billingAddress: {
      title: "Mr.",
      givenName: "Piet",
      familyName: "Mondriaan",
      streetAndNumber: "Keizersgracht 126",
      streetAdditional: "Apt. 1",
      postalCode: "1234AB",
      email: "piet@example.org",
      phone: "31208202070",
      city: "Amsterdam",
      region: "Noord-Holland",
      country: "NL",
    },
    shippingAddress: {
      title: "Mr.",
      givenName: "Piet",
      familyName: "Mondriaan",
      organizationName: "Mollie B.V.",
      streetAndNumber: "Keizersgracht 126",
      streetAdditional: "Apt. 1",
      postalCode: "1234AB",
      email: "piet@example.org",
      phone: "31208202070",
      city: "Amsterdam",
      region: "Noord-Holland",
      country: "NL",
    },
    locale: "en_US",
    countryCode: "BE",
    method: "ideal",
    restrictPaymentMethodsToCountry: "NL",
    captureMode: "manual",
    captureDelay: "8 hours",
    captureBefore: "2024-03-20T09:28:37+00:00",
    applicationFee: {
      amount: {
        currency: "EUR",
        value: "10.00",
      },
      description: "Platform fee",
    },
    routing: [
      {
        resource: "route",
        id: "rt_5B8cwPMGnU",
        mode: "live",
        amount: {
          currency: "EUR",
          value: "10.00",
        },
        destination: {
          type: "organization",
          organizationId: "org_1234567",
        },
        createdAt: "2024-12-12T10:00:00+00:00",
        releaseDate: "2024-12-12",
        links: {
          self: {
            href: "https://...",
            type: "application/hal+json",
          },
          payment: {
            href: "https://...",
            type: "application/hal+json",
          },
        },
      },
    ],
    sequenceType: "oneoff",
    subscriptionId: "sub_5B8cwPMGnU",
    mandateId: "mdt_5B8cwPMGnU",
    customerId: "cst_5B8cwPMGnU",
    profileId: "pfl_5B8cwPMGnU",
    settlementId: "stl_5B8cwPMGnU",
    orderId: "ord_5B8cwPMGnU",
    status: "open",
    statusReason: null,
    isCancelable: true,
    details: {
      consumerName: "John Doe",
      consumerAccount: "NL91ABNA0417164300",
      consumerBic: "ABNANL2A",
      cardNumber: "************1234",
      bankName: "Mollie Bank",
      bankAccount: "NL91ABNA0417164300",
      bankBic: "ABNANL2A",
      bizumReference: "2901tq2ure1d",
      cardHolder: "John Doe",
      cardAudience: "consumer",
      cardLabel: "Mastercard",
      cardCountryCode: "NL",
      cardExpiryDate: "12/25",
      cardFunding: "credit",
      cardSecurity: "normal",
      feeRegion: "maestro",
      failureReason: "card_declined",
      failureMessage: "Your card was declined.",
      wallet: "applepay",
      multibancoReference: "123456789",
      multibancoEntity: "98765",
      sellerProtection: "ELIGIBLE",
      paypalFee: {
        currency: "EUR",
        value: "10.00",
      },
      terminalId: "term_12345",
      dueDate: new RFCDate("2025-01-01"),
      signatureDate: new RFCDate("2024-03-20"),
      qrCode: {
        height: 300,
        width: 300,
        src: "https://www.mollie.com/images/qr-code.png",
      },
      remainderAmount: {
        currency: "EUR",
        value: "10.00",
      },
      remainderMethod: "creditcard",
    },
    createdAt: "2024-03-20T09:13:37+00:00",
    authorizedAt: "2024-03-20T09:28:37+00:00",
    paidAt: "2024-03-20T09:28:37+00:00",
    canceledAt: "2024-03-20T09:28:37+00:00",
    expiresAt: "2024-03-20T09:28:37+00:00",
    expiredAt: "2024-03-20T09:28:37+00:00",
    failedAt: "2024-03-20T09:28:37+00:00",
    links: {
      self: {
        href: "https://...",
        type: "application/hal+json",
      },
      checkout: {
        href: "https://...",
        type: "application/hal+json",
      },
      mobileAppCheckout: {
        href: "https://...",
        type: "application/hal+json",
      },
      changePaymentState: {
        href: "https://...",
        type: "application/hal+json",
      },
      dashboard: {
        href: "https://...",
        type: "application/hal+json",
      },
      refunds: {
        href: "https://...",
        type: "application/hal+json",
      },
      chargebacks: {
        href: "https://...",
        type: "application/hal+json",
      },
      captures: {
        href: "https://...",
        type: "application/hal+json",
      },
      settlement: {
        href: "https://...",
        type: "application/hal+json",
      },
      customer: {
        href: "https://...",
        type: "application/hal+json",
      },
      mandate: {
        href: "https://...",
        type: "application/hal+json",
      },
      subscription: {
        href: "https://...",
        type: "application/hal+json",
      },
      order: {
        href: "https://...",
        type: "application/hal+json",
      },
      terminal: {
        href: "https://...",
        type: "application/hal+json",
      },
      documentation: {
        href: "https://...",
        type: "application/hal+json",
      },
      status: {
        href: "https://...",
        type: "application/hal+json",
      },
      payOnline: {
        href: "https://...",
        type: "application/hal+json",
      },
    },
  },
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `payment`                                              | [models.PaymentResponse](../models/paymentresponse.md) | :heavy_minus_sign:                                     | N/A                                                    |