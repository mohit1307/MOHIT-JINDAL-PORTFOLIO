const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeInput(value: string, maxLength = 2000): string {
  let cleaned = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 32 && code !== 127 && value[i] !== '<' && value[i] !== '>') {
      cleaned += value[i];
    }
  }
  return cleaned.trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export interface InquiryFormInput {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  companyName: string;
  projectType: string;
  serviceIds: string[];
  packageId: string | null;
  budgetRange: string;
  timeline: string;
  referenceWebsite: string;
  projectDescription: string;
  honeypot?: string;
}

export function validateInquiryInput(input: InquiryFormInput): {
  valid: boolean;
  error?: string;
  sanitized?: InquiryFormInput;
} {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { valid: false, error: 'Spam protection triggered.' };
  }

  const clientName = sanitizeInput(input.clientName, 100);
  const clientEmail = sanitizeInput(input.clientEmail, 140).toLowerCase();
  const clientPhone = sanitizeInput(input.clientPhone, 40);
  const companyName = sanitizeInput(input.companyName, 120);
  const projectType = sanitizeInput(input.projectType, 80);
  const budgetRange = sanitizeInput(input.budgetRange, 60);
  const timeline = sanitizeInput(input.timeline, 60);
  const referenceWebsite = input.referenceWebsite.trim();
  const projectDescription = sanitizeInput(input.projectDescription, 3000);

  if (clientName.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!isValidEmail(clientEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!projectType) {
    return { valid: false, error: 'Please select a project type.' };
  }
  if (input.serviceIds.length === 0) {
    return { valid: false, error: 'Please select at least one required service.' };
  }
  if (!budgetRange || !timeline) {
    return { valid: false, error: 'Please select your estimated budget and target timeline.' };
  }
  if (referenceWebsite && !isValidHttpUrl(referenceWebsite)) {
    return {
      valid: false,
      error: 'Reference website must start with https:// or http://.',
    };
  }
  if (projectDescription.length < 15) {
    return {
      valid: false,
      error: 'Please provide a project description (at least 15 characters).',
    };
  }

  return {
    valid: true,
    sanitized: {
      ...input,
      clientName,
      clientEmail,
      clientPhone,
      companyName,
      projectType,
      budgetRange,
      timeline,
      referenceWebsite,
      projectDescription,
    },
  };
}

export interface ContactFormInput {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export function validateContactInput(input: ContactFormInput): {
  valid: boolean;
  error?: string;
  sanitized?: ContactFormInput;
} {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { valid: false, error: 'Spam protection triggered.' };
  }

  const senderName = sanitizeInput(input.senderName, 100);
  const senderEmail = sanitizeInput(input.senderEmail, 140).toLowerCase();
  const subject = sanitizeInput(input.subject, 140) || 'General Inquiry';
  const message = sanitizeInput(input.message, 2500);

  if (senderName.length < 2) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (!isValidEmail(senderEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (message.length < 5) {
    return { valid: false, error: 'Please enter a message (at least 5 characters).' };
  }

  return {
    valid: true,
    sanitized: { senderName, senderEmail, subject, message },
  };
}
