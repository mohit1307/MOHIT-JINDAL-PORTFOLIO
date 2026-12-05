/**
 * Modular Payment Boundary (v1 intentionally disabled).
 * Future integrations (Stripe, Razorpay, Paddle) implement PaymentProviderAdapter
 * without altering database proposal tables or inquiry workflows.
 */

export interface CheckoutSessionRequest {
  proposalId: string;
  proposalNumber: string;
  amountUsd: number;
  clientEmail: string;
  description: string;
}

export interface CheckoutSessionResult {
  enabled: boolean;
  checkoutUrl?: string;
  message: string;
}

export interface PaymentProviderAdapter {
  readonly providerName: string;
  readonly isEnabled: boolean;
  createCheckoutSession(request: CheckoutSessionRequest): Promise<CheckoutSessionResult>;
}

export class DisabledV1PaymentAdapter implements PaymentProviderAdapter {
  readonly providerName = 'none (v1 manual quotation)';
  readonly isEnabled = false;

  async createCheckoutSession(_request: CheckoutSessionRequest): Promise<CheckoutSessionResult> {
    return {
      enabled: false,
      message:
        'Online payments are disabled in v1. Quotations and invoicing are managed via custom proposals.',
    };
  }
}

export const paymentAdapter: PaymentProviderAdapter = new DisabledV1PaymentAdapter();
