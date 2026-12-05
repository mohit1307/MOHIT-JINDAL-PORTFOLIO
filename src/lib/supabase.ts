import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { ContactFormInput, InquiryFormInput } from './validation';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-ref') &&
    !supabaseAnonKey.includes('your-supabase-anon-key'),
);

let clientInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!clientInstance) {
    clientInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return clientInstance;
}

export interface SubmitInquiryResponse {
  ok: boolean;
  inquiry?: {
    id: string;
    reference_code: string;
    status: string;
    created_at: string;
  };
  error?: string;
}

export async function submitHireUsInquiry(
  payload: InquiryFormInput & { elapsedMs: number },
): Promise<SubmitInquiryResponse> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      error:
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env and deploy the submit-inquiry Edge Function.',
    };
  }

  const { data, error } = await client.functions.invoke('submit-inquiry', {
    body: payload,
  });

  if (error) {
    return {
      ok: false,
      error: error.message || 'Failed to reach inquiry submission service.',
    };
  }

  if (data?.error) {
    return { ok: false, error: String(data.error) };
  }

  if (!data?.inquiry?.id) {
    return { ok: false, error: 'Unexpected response from server: inquiry was not confirmed.' };
  }

  return { ok: true, inquiry: data.inquiry };
}

export interface SubmitContactResponse {
  ok: boolean;
  contact?: {
    id: string;
    created_at: string;
  };
  error?: string;
}

export async function submitContactMessage(
  payload: ContactFormInput & { elapsedMs: number },
): Promise<SubmitContactResponse> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      error:
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env and deploy the submit-contact Edge Function.',
    };
  }

  const { data, error } = await client.functions.invoke('submit-contact', {
    body: payload,
  });

  if (error) {
    return {
      ok: false,
      error: error.message || 'Failed to reach contact message service.',
    };
  }

  if (data?.error) {
    return { ok: false, error: String(data.error) };
  }

  if (!data?.contact?.id) {
    return { ok: false, error: 'Unexpected response from server: message was not confirmed.' };
  }

  return { ok: true, contact: data.contact };
}
