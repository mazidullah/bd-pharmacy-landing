export type ContactMessageInput = {
  name: string;
  phone: string;
  email: string | null;
  message: string;
  locale: 'en' | 'bn';
};

function supabaseConfig(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '');
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )?.trim();
  if (!url || !key) return null;
  return { url, key };
}

export function isContactFormConfigured(): boolean {
  return supabaseConfig() !== null;
}

/** Inserts one row into public.contact_messages through Supabase's REST (PostgREST) API. */
export async function submitContactMessage(input: ContactMessageInput): Promise<void> {
  const config = supabaseConfig();
  if (!config) throw new Error('Contact form is not configured');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`${config.url}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: input.name,
        phone: input.phone,
        email: input.email,
        message: input.message,
        locale: input.locale,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Supabase insert failed (${res.status})${detail ? `: ${detail.slice(0, 200)}` : ''}`);
    }
  } finally {
    clearTimeout(timer);
  }
}
