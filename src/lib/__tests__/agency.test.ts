import { describe, expect, it } from 'vitest';
import { paymentAdapter } from '../payments';
import {
  isSupabaseConfigured,
  submitContactMessage,
  submitHireUsInquiry,
} from '../supabase';
import {
  isValidEmail,
  isValidHttpUrl,
  sanitizeInput,
  validateContactInput,
  validateInquiryInput,
} from '../validation';

describe('Input sanitization & validation', () => {
  it('strips control characters and angle brackets', () => {
    expect(sanitizeInput('  <script>alert(1)</script>Hello\u0000World  ')).toBe(
      'scriptalert(1)/scriptHelloWorld',
    );
  });

  it('validates email addresses and http(s) URLs', () => {
    expect(isValidEmail('client@example.com')).toBe(true);
    expect(isValidEmail('bad-email')).toBe(false);

    expect(isValidHttpUrl('https://example.com/ref')).toBe(true);
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpUrl('')).toBe(true);
  });

  it('rejects honeypot spam on Hire Us inquiry', () => {
    const res = validateInquiryInput({
      clientName: 'Alex Rivera',
      clientEmail: 'alex@company.com',
      clientPhone: '',
      companyName: '',
      projectType: 'Full-Stack Web App',
      serviceIds: ['svc-1'],
      packageId: null,
      budgetRange: '$800 – $1,500',
      timeline: '2–4 Weeks',
      referenceWebsite: 'https://example.com',
      projectDescription: 'Need a full-stack client portal with PostgreSQL.',
      honeypot: 'http://spam-bot.invalid',
    });
    expect(res.valid).toBe(false);
  });

  it('rejects missing services or invalid URLs on Hire Us inquiry', () => {
    const noServices = validateInquiryInput({
      clientName: 'Alex Rivera',
      clientEmail: 'alex@company.com',
      clientPhone: '',
      companyName: '',
      projectType: 'Full-Stack Web App',
      serviceIds: [],
      packageId: null,
      budgetRange: '$800 – $1,500',
      timeline: '2–4 Weeks',
      referenceWebsite: '',
      projectDescription: 'Need a full-stack client portal with PostgreSQL.',
    });
    expect(noServices.valid).toBe(false);

    const badUrl = validateInquiryInput({
      clientName: 'Alex Rivera',
      clientEmail: 'alex@company.com',
      clientPhone: '',
      companyName: '',
      projectType: 'Full-Stack Web App',
      serviceIds: ['svc-1'],
      packageId: null,
      budgetRange: '$800 – $1,500',
      timeline: '2–4 Weeks',
      referenceWebsite: 'ftp://invalid.example.com',
      projectDescription: 'Need a full-stack client portal with PostgreSQL.',
    });
    expect(badUrl.valid).toBe(false);
  });

  it('accepts and normalizes valid inquiry & contact payloads', () => {
    const inq = validateInquiryInput({
      clientName: '  Alex Rivera ',
      clientEmail: 'ALEX@Company.com ',
      clientPhone: '+1 555 234 5678',
      companyName: 'Acme Labs',
      projectType: 'Full-Stack Web App',
      serviceIds: ['svc-1'],
      packageId: null,
      budgetRange: '$800 – $1,500',
      timeline: '2–4 Weeks',
      referenceWebsite: 'https://acme.dev',
      projectDescription: 'Build a full-stack customer dashboard and proposal workflow.',
    });
    expect(inq.valid).toBe(true);
    expect(inq.sanitized?.clientEmail).toBe('alex@company.com');

    const contact = validateContactInput({
      senderName: 'Sam Lee',
      senderEmail: 'SAM@EXAMPLE.COM',
      subject: 'Hello',
      message: 'Interested in collaborating on a Node.js project.',
    });
    expect(contact.valid).toBe(true);
    expect(contact.sanitized?.senderEmail).toBe('sam@example.com');
  });
});

describe('Modular Payment Boundary (v1 disabled)', () => {
  it('keeps online payments disabled in v1', async () => {
    expect(paymentAdapter.isEnabled).toBe(false);
    const res = await paymentAdapter.createCheckoutSession({
      proposalId: 'prop-1',
      proposalNumber: 'PRP-0001',
      amountUsd: 1299,
      clientEmail: 'client@example.com',
      description: 'Growth Web App',
    });
    expect(res.enabled).toBe(false);
  });
});

describe('Supabase Honest Error Handling (when unconfigured)', () => {
  it('never fakes success when Supabase credentials are missing', async () => {
    expect(isSupabaseConfigured).toBe(false);

    const inqResult = await submitHireUsInquiry({
      clientName: 'Alex Rivera',
      clientEmail: 'alex@company.com',
      clientPhone: '',
      companyName: '',
      projectType: 'Full-Stack Web App',
      serviceIds: ['svc-1'],
      packageId: null,
      budgetRange: '$800 – $1,500',
      timeline: '2–4 Weeks',
      referenceWebsite: '',
      projectDescription: 'Full-stack portal inquiry test payload.',
      elapsedMs: 4000,
    });
    expect(inqResult.ok).toBe(false);
    expect(inqResult.error).toContain('Supabase is not configured');

    const msgResult = await submitContactMessage({
      senderName: 'Sam Lee',
      senderEmail: 'sam@example.com',
      subject: 'Test',
      message: 'Testing real error reporting.',
      elapsedMs: 4000,
    });
    expect(msgResult.ok).toBe(false);
    expect(msgResult.error).toContain('Supabase is not configured');
  });
});
