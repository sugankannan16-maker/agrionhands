import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type AccessCheckResult =
  | { ok: true; userId: string }
  | { ok: false; response: Response };

export async function requireCurrentAccess(request: Request): Promise<AccessCheckResult> {
  const authorization = request.headers.get("authorization");
  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : "";
  const supabaseUrl = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

  if (!token) {
    return { ok: false, response: new Response("Sign in is required", { status: 401 }) };
  }
  if (!supabaseUrl || !publishableKey) {
    return { ok: false, response: new Response("Access verification is unavailable", { status: 503 }) };
  }

  const authClient = createClient<Database>(supabaseUrl, publishableKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await authClient.auth.getUser(token);
  if (userError || !userData.user) {
    return { ok: false, response: new Response("Invalid session", { status: 401 }) };
  }

  const now = new Date().toISOString();
  const { data: activePass, error: accessError } = await authClient
    .from("access_payments")
    .select("id")
    .eq("user_id", userData.user.id)
    .eq("status", "successful")
    .lte("access_started_at", now)
    .gt("access_until", now)
    .limit(1)
    .maybeSingle();

  if (accessError) {
    return { ok: false, response: new Response("Access verification failed", { status: 503 }) };
  }
  if (!activePass) {
    return { ok: false, response: new Response("A verified access pass is required", { status: 402 }) };
  }

  return { ok: true, userId: userData.user.id };
}