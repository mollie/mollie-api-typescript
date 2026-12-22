# ListSettlementRefundResponse

## Example Usage

```typescript
import { ListSettlementRefundResponse } from "mollie-api-typescript/models";
import { RFCDate } from "mollie-api-typescript/types";

let value: ListSettlementRefundResponse = {
  resource: "refund",
  id: "re_5B8cwPMGnU",
  mode: "live",
  description: "Refunding a Chess Board",
  amount: {
    currency: "EUR",
    value: "10.00",
  },
  metadata: {},
  paymentId: "tr_5B8cwPMGnU",
  settlementId: "stl_5B8cwPMGnU",
  status: "refunded",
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
  },
  embedded: {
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
      lines: [
        {
          type: "physical",
          description: "LEGO 4440 Forest Police Station",
          quantity: 1,
          quantityUnit: "pcs",
          unitPrice: {
            currency: "EUR",
            value: "10.00",
          },
          discountAmount: {
            currency: "EUR",
            value: "10.00",
          },
          totalAmount: {
            currency: "EUR",
            value: "10.00",
          },
          vatRate: "21.00",
          vatAmount: {
            currency: "EUR",
            value: "10.00",
          },
          sku: "9780241661628",
          categories: [
            "meal",
            "eco",
          ],
          imageUrl: "https://...",
          productUrl: "https://...",
          recurring: {
            description: "Gym subscription",
            interval: "12 months",
            amount: {
              currency: "EUR",
              value: "10.00",
            },
            times: 1,
            startDate: "2024-12-12",
          },
        },
      ],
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
      statusReason: {
        code: "insufficient_funds",
        message:
          "The account associated with the card has insufficient funds. The shopper should use another payment method or\ncontact their bank.",
      },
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
  },
  settlementAmount: {
    currency: "EUR",
    value: "10.00",
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                                                                                                                                                                                                             | Type                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required                                                                                                                                                                                                                                                                                                                                                                                                                                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                       | Example                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `resource`                                                                                                                                                                                                                                                                                                                                                                                                                                        | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.                                                                                                                                                                                                                                                                                                                                       | refund                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `id`                                                                                                                                                                                                                                                                                                                                                                                                                                              | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie<br/>will always refer to the refund by this ID. Example: `re_4qqhO89gsT`.                                                                                                                                                                                                                                                        | re_5B8cwPMGnU                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `mode`                                                                                                                                                                                                                                                                                                                                                                                                                                            | [models.SettlementMode](../models/settlementmode.md)                                                                                                                                                                                                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | Whether this entity was created in live mode or in test mode. Settlements are always in live mode.                                                                                                                                                                                                                                                                                                                                                | live                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `description`                                                                                                                                                                                                                                                                                                                                                                                                                                     | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | The description of the refund that may be shown to your customer, depending on the payment method used.                                                                                                                                                                                                                                                                                                                                           | Refunding a Chess Board                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `amount`                                                                                                                                                                                                                                                                                                                                                                                                                                          | [models.Amount](../models/amount.md)                                                                                                                                                                                                                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.                                                                                                                                                                                                                                                                                                                                                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `metadata`                                                                                                                                                                                                                                                                                                                                                                                                                                        | *models.Metadata*                                                                                                                                                                                                                                                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever<br/>you fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.                                                                                                                                                                                                             |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `paymentId`                                                                                                                                                                                                                                                                                                                                                                                                                                       | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | The unique identifier of the payment this refund was created for.<br/>The full payment object can be retrieved via the payment URL in the `_links` object.                                                                                                                                                                                                                                                                                        | tr_5B8cwPMGnU                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `settlementId`                                                                                                                                                                                                                                                                                                                                                                                                                                    | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                | The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).                                                                                                                                                                                                                                                                                                                | stl_5B8cwPMGnU                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `status`                                                                                                                                                                                                                                                                                                                                                                                                                                          | [models.SettlementRefundStatus](../models/settlementrefundstatus.md)                                                                                                                                                                                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund<br/>could not be processed.                                                                                                                                                                                                                                                                                                                    | refunded                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `createdAt`                                                                                                                                                                                                                                                                                                                                                                                                                                       | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.                                                                                                                                                                                                                                                                                                                                             | 2024-03-20T09:13:37+00:00                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `externalReference`                                                                                                                                                                                                                                                                                                                                                                                                                               | [models.ListSettlementRefundResponseExternalReference](../models/listsettlementrefundresponseexternalreference.md)                                                                                                                                                                                                                                                                                                                                | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                | N/A                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `routingReversals`                                                                                                                                                                                                                                                                                                                                                                                                                                | [models.ListSettlementRefundResponseRoutingReversal](../models/listsettlementrefundresponseroutingreversal.md)[]                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                | *This feature is only available to marketplace operators.*<br/><br/>When creating refunds for *routed* payments, by default the full amount is deducted from your balance.<br/><br/>If you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount<br/>needs to be reversed from which merchant(s).<br/><br/>If you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead. |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `links`                                                                                                                                                                                                                                                                                                                                                                                                                                           | [models.ListSettlementRefundResponseLinks](../models/listsettlementrefundresponselinks.md)                                                                                                                                                                                                                                                                                                                                                        | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                | An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.                                                                                                                                                                                                                                                                                                                                                 |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `embedded`                                                                                                                                                                                                                                                                                                                                                                                                                                        | [models.ListSettlementRefundResponseEmbedded](../models/listsettlementrefundresponseembedded.md)                                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                | An object with the embedded resources you requested via the `embed` query string parameter. Only present<br/>in the response of Get refund when the `embed` parameter was used; never present on other refund<br/>operations.                                                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `settlementAmount`                                                                                                                                                                                                                                                                                                                                                                                                                                | [models.ListSettlementRefundResponseSettlementAmount](../models/listsettlementrefundresponsesettlementamount.md)                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                | The amount deducted from your account balance for this refund, converted to the currency your account is<br/>settled in. Always a **negative** amount.<br/><br/>For refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.                                                                                                                                                                                        |                                                                                                                                                                                                                                                                                                                                                                                                                                                   |