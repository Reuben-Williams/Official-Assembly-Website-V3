export type SupabaseStatus =
  | {
      configured: true;
      url: string;
      publishableKey: string;
    }
  | {
      configured: false;
      reason: string;
    };

export function getSupabaseStatus(): SupabaseStatus {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey) {
    return {
      configured: false,
      reason: "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    };
  }

  return {
    configured: true,
    url,
    publishableKey,
  };
}
