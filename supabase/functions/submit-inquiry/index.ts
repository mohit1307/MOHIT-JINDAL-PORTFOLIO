import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  let cleaned = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 32 && code !== 127 && value[i] !== '<' && value[i] !== '>') {
      cleaned += value[i];
    }
  }
  return cleaned.trim().slice(0, maxLen);
}

function sanitizeUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  const trimmed = value.trim().slice(0, 300);
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

async function hashIp(ip: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const rateSalt = Deno.env.get('RATE_LIMIT_SALT') ?? 'agency-rate-salt';

    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: 'Server configuration error: missing Supabase environment.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const body = await req.json();

    // Spam guard 1: Honeypot field must remain empty
    if (typeof body.honeypot === 'string' && body.honeypot.trim().length > 0) {
      return new Response(JSON.stringify({ error: 'Spam detected.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Spam guard 2: Form fill timing check (>= 1.5s)
    if (typeof body.elapsedMs === 'number' && body.elapsedMs < 1500) {
      return new Response(
        JSON.stringify({ error: 'Submission rejected: please review your inquiry details.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const clientName = sanitizeText(body.clientName, 100);
    const clientEmail = sanitizeText(body.clientEmail, 140).toLowerCase();
    const clientPhone = sanitizeText(body.clientPhone, 40) || null;
    const companyName = sanitizeText(body.companyName, 120) || null;
    const projectType = sanitizeText(body.projectType, 80);
    const budgetRange = sanitizeText(body.budgetRange, 60);
    const timeline = sanitizeText(body.timeline, 60);
    const projectDescription = sanitizeText(body.projectDescription, 3000);
    const referenceWebsiteRaw =
      typeof body.referenceWebsite === 'string' ? body.referenceWebsite.trim() : '';
    const referenceWebsite = sanitizeUrl(referenceWebsiteRaw);
    const packageId = typeof body.packageId === 'string' && body.packageId ? body.packageId : null;
    const serviceIds: string[] = Array.isArray(body.serviceIds)
      ? body.serviceIds.filter((id: unknown): id is string => typeof id === 'string').slice(0, 10)
      : [];

    if (clientName.length < 2) {
      return new Response(JSON.stringify({ error: 'Please provide your full name.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!EMAIL_RE.test(clientEmail)) {
      return new Response(JSON.stringify({ error: 'Please enter a valid email address.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!projectType || !budgetRange || !timeline) {
      return new Response(
        JSON.stringify({ error: 'Project type, budget range, and timeline are required.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    if (projectDescription.length < 15) {
      return new Response(
        JSON.stringify({ error: 'Please provide at least 15 characters describing your project.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    if (referenceWebsiteRaw && !referenceWebsite) {
      return new Response(
        JSON.stringify({ error: 'Reference website must be a valid http:// or https:// URL.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false },
    });

    // Rate limiting: max 5 inquiries per 15 minutes per IP hash
    const rawIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('cf-connecting-ip') ||
      'unknown';
    const ipHash = await hashIp(rawIp, rateSalt);
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString();

    const { count, error: countError } = await adminClient
      .from('inquiries')
      .select('id', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', fifteenMinutesAgo);

    if (countError) {
      return new Response(JSON.stringify({ error: 'Rate limit verification failed.' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if ((count ?? 0) >= 5) {
      return new Response(
        JSON.stringify({ error: 'Too many inquiries submitted recently. Please wait 15 minutes.' }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const referenceCode = `INQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    const { data: insertedInquiry, error: insertError } = await adminClient
      .from('inquiries')
      .insert({
        reference_code: referenceCode,
        client_name: clientName,
        client_email: clientEmail,
        client_phone: clientPhone,
        company_name: companyName,
        project_type: projectType,
        package_id: packageId,
        budget_range: budgetRange,
        timeline,
        reference_website: referenceWebsite,
        project_description: projectDescription,
        status: 'New',
        ip_hash: ipHash,
      })
      .select('id, reference_code, status, created_at')
      .single();

    if (insertError || !insertedInquiry) {
      return new Response(
        JSON.stringify({ error: insertError?.message ?? 'Failed to save inquiry.' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    if (serviceIds.length > 0) {
      const joinRows = serviceIds.map((serviceId) => ({
        inquiry_id: insertedInquiry.id,
        service_id: serviceId,
      }));
      const { error: joinError } = await adminClient.from('inquiry_services').insert(joinRows);
      if (joinError) {
        return new Response(
          JSON.stringify({
            error: `Inquiry saved (${insertedInquiry.reference_code}), but failed linking services: ${joinError.message}`,
          }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        );
      }
    }

    return new Response(JSON.stringify({ inquiry: insertedInquiry }), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error.';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
