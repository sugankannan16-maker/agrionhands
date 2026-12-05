import { redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export async function requireCurrentAccessForBrowserRoute() {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    throw redirect({ to: "/auth/buyer-login" });
  }

  const now = new Date().toISOString();
  const { data: activePass, error: accessError } = await supabase
    .from("access_payments")
    .select("id")
    .eq("user_id", userData.user.id)
    .eq("status", "successful")
    .lte("access_started_at", now)
    .gt("access_until", now)
    .limit(1)
    .maybeSingle();

  if (accessError || !activePass) {
    throw redirect({ to: "/access" });
  }

  return { userId: userData.user.id };
}