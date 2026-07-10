"use client";

import { createClient } from "@/lib/supabase/client";

type SubmissionPayload = Record<string, string | boolean | string[]>;

export async function submitDemoForm(table: string, payload: SubmissionPayload) {
  const supabase = createClient();

  if (!supabase) {
    return {
      ok: true,
      mode: "demo" as const,
      message: "Demo saved locally. Add Supabase env vars to store submissions.",
    };
  }

  const { error } = await supabase.from(table).insert(payload);

  if (error) {
    return {
      ok: false,
      mode: "supabase" as const,
      message: error.message,
    };
  }

  return {
    ok: true,
    mode: "supabase" as const,
    message: "Submitted successfully.",
  };
}
