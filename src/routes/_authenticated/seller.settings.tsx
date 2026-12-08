import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/lib/auth";
import { SettingsPage } from "@/components/shop/SettingsPage";

export const Route = createFileRoute("/_authenticated/seller/settings")({
  head: () => ({
    meta: [
      { title: "Seller Account Settings — Agri on Hands" },
      { name: "description", content: "Manage the farm profile, contact details and location shown with your Agri on Hands listings." },
      { property: "og:title", content: "Seller Account Settings — Agri on Hands" },
      { property: "og:description", content: "Keep your farm-shop profile and contact details up to date." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <RoleGate role="seller">
      <SettingsPage module="seller" />
    </RoleGate>
  ),
});
