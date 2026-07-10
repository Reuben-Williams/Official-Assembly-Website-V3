"use client";

import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseStatus } from "@/lib/supabase/config";

export function createClient() {
  const status = getSupabaseStatus();

  if (!status.configured) {
    return null;
  }

  return createBrowserClient(status.url, status.publishableKey);
}
