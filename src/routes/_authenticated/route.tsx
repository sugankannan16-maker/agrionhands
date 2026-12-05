import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth/buyer-login" });

    if (location.pathname === "/payment-review") return { user: data.user };

    const now = new Date().toISOString();
    const { data: activePass, error: accessError } = await supabase
      .from("access_payments")
      .select("id")
      .eq("user_id", data.user.id)
      .eq("status", "successful")
      .lte("access_started_at", now)
      .gt("access_until", now)
      .limit(1)
      .maybeSingle();
    if (accessError || !activePass) throw redirect({ to: "/access" });

    return { user: data.user };
  },
  component: () => <Outlet />,
});
