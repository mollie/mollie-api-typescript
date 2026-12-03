# ListPaymentDisputesResponse

## Example Usage

```typescript
import { ListPaymentDisputesResponse } from "mollie-api-typescript/models/operations";

let value: ListPaymentDisputesResponse = {
  result: {
    count: 5,
    embedded: {
      disputes: [
        {
          resource: "dispute",
          id: "dsp_5B8cwPMGnU",
          mode: "live",
          createdAt: "2024-03-20T09:13:37+00:00",
          updatedAt: new Date("2026-01-15T10:30:00Z"),
          responseDueBefore: new Date("2024-02-12T12:13:35.0Z"),
          reason: {
            code: "4855",
            description: "Goods or services not provided or not as described",
          },
          status: "response-required",
          amount: {
            currency: "EUR",
            value: "10.00",
          },
          paymentId: "tr_5B8cwPMGnU",
          embedded: {
            evidence: [
              {
                resource: "evidence",
                type: "file",
                id: "dspe_abc123",
                fileId: "file_1A2B3C4D5E",
                description: "Screenshot of the delivery confirmation",
                links: {
                  download: {
                    href:
                      "https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345",
                    type: "application/pdf",
                    expiresAt: new Date("2026-01-15T10:40:00Z"),
                  },
                },
              },
            ],
            resolution: {
              resource: "dispute-resolution",
              id: "dspr_5B8cwPMGnU6qLbRvo7qEZo",
              type: "loss-accepted",
              outcome: "LOST",
              outcomeDetails:
                "The dispute was resolved in favor of the merchant.",
              createdAt: "2024-03-20T09:13:37+00:00",
            },
          },
          links: {
            self: {
              href: "https://...",
              type: "application/hal+json",
            },
            payment: {
              href: "https://...",
              type: "application/hal+json",
            },
            defenses: {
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
    },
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

| Field                                                                                                    | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                 | [operations.ListPaymentDisputesResponseBody](../../models/operations/listpaymentdisputesresponsebody.md) | :heavy_check_mark:                                                                                       | N/A                                                                                                      |