import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/lib/auth";
import { SettingsPage } from "@/components/shop/SettingsPage";

export const Route = createFileRoute("/_authenticated/buyer/settings")({
  head: () => ({
    meta: [
      { title: "Buyer Account Settings — Agri on Hands" },
      { name: "description", content: "Update your buyer profile and contact details for the Agri on Hands crop marketplace." },
      { property: "og:title", content: "Buyer Account Settings — Agri on Hands" },
      { property: "og:description", content: "Manage your marketplace profile and account details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <RoleGate role="buyer">
      <SettingsPage module="buyer" />
    </RoleGate>
  ),
});
