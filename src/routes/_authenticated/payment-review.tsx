import { useState } from "react";
import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, FileImage, ShieldCheck, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { listPendingAccessPayments, reviewAccessPayment } from "@/lib/access.functions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/_authenticated/payment-review")({
  head: () => ({
    meta: [
      { title: "Payment Review — Agri on Hands" },
      { name: "description", content: "Review pending Agri on Hands access requests against bank records." },
      { property: "og:title", content: "Payment Review — Agri on Hands" },
      { property: "og:description", content: "Check GPay references against bank records before granting access." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: async () => {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) throw redirect({ to: "/auth/buyer-login" });

    const { data: reviewerRole, error: roleError } = await supabase
      .from("user_roles")
      .select("id")
      .eq("user_id", userData.user.id)
      .eq("role", "payment_reviewer")
      .limit(1)
      .maybeSingle();
    if (roleError || !reviewerRole) throw redirect({ to: "/access" });
  },
  loader: () => listPendingAccessPayments(),
  component: PaymentReviewPage,
});

function PaymentReviewPage() {
  const requests = Route.useLoaderData();
  const router = useRouter();
  const review = useServerFn(reviewAccessPayment);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [messageIsError, setMessageIsError] = useState(false);

  async function decide(paymentId: string, decision: "successful" | "failed") {
    const note = notes[paymentId] ?? "";
    if (decision === "successful" && confirmed[paymentId] !== true) {
      setMessage("Confirm that this UTR matches your bank record before approving.");
      setMessageIsError(true);
      return;
    }
    if (decision === "failed" && !note.trim()) {
      setMessage("Add a short reason before rejecting this request.");
      setMessageIsError(true);
      return;
    }

    setBusyId(paymentId);
    setMessage("");
    try {
      await review({
        data: {
          paymentId,
          decision,
          bankMatchConfirmed: confirmed[paymentId] === true,
          note,
        },
      });
      setMessage(decision === "successful" ? "Verified. Seven days of access are now active." : "Request marked as not verified.");
      setMessageIsError(false);
      await router.invalidate();
    } catch {
      setMessage("The request could not be updated. Refresh the list and try again.");
      setMessageIsError(true);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="container-page py-10 md:py-16">
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-grass-600">Authorized reviewer</p>
        <h1 className="mt-3 text-4xl text-leaf-gradient md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>Payment review</h1>
        <p className="mt-3 text-sm leading-relaxed text-grass-700">Match each UTR against the bank record before approving. Uploaded screenshots are supporting evidence only; they do not grant access.</p>
      </header>

      {message && <p role={messageIsError ? "alert" : "status"} className={`mb-5 text-sm ${messageIsError ? "text-destructive" : "text-grass-800"}`}>{message}</p>}
      {requests.length === 0 ? (
        <div className="glass rounded-2xl p-7 text-center text-sm text-grass-700">No pending access requests.</div>
      ) : (
        <div className="space-y-5">
          {requests.map((request) => (
            <article key={request.id} className="glass rounded-2xl p-5 md:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-grass-900">₹{request.amountInr} · 7-day access</h2>
                    <span className="rounded-full bg-sun-500/20 px-2.5 py-1 text-xs font-semibold text-grass-900">Pending</span>
                  </div>
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div><dt className="text-xs text-grass-600">UTR / GPay reference</dt><dd className="mt-1 break-all font-semibold text-grass-900">{request.utr}</dd></div>
                    <div><dt className="text-xs text-grass-600">Account ID</dt><dd className="mt-1 break-all font-medium text-grass-800">{request.userId}</dd></div>
                    <div><dt className="text-xs text-grass-600">Submitted</dt><dd className="mt-1 text-grass-800">{new Date(request.submittedAt).toLocaleString("en-IN")}</dd></div>
                  </dl>
                  {request.receiptUrl && (
                    <Button asChild variant="outline" size="sm" className="mt-4 rounded-full border-grass-800/20 text-grass-800">
                      <a href={request.receiptUrl} target="_blank" rel="noopener noreferrer"><FileImage aria-hidden />Open payment proof</a>
                    </Button>
                  )}
                </div>
                <div className="w-full shrink-0 space-y-3 md:max-w-sm">
                  <Textarea
                    value={notes[request.id] ?? ""}
                    onChange={(event) => setNotes((previous) => ({ ...previous, [request.id]: event.target.value }))}
                    maxLength={500}
                    placeholder="Bank-record note or rejection reason"
                    aria-label={`Review note for ${request.utr}`}
                    className="min-h-20 border-grass-800/15 bg-white/80"
                  />
                  <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-grass-700">
                    <Checkbox
                      checked={confirmed[request.id] === true}
                      onCheckedChange={(value) => setConfirmed((previous) => ({ ...previous, [request.id]: value === true }))}
                    />
                    <span><ShieldCheck aria-hidden className="mr-1 inline size-4 align-text-bottom" />I checked the bank record and matched this UTR.</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" disabled={busyId === request.id || confirmed[request.id] !== true} onClick={() => void decide(request.id, "successful")} className="rounded-full bg-grass-800 text-grass-50 hover:bg-grass-900">
                      <Check aria-hidden />Approve access
                    </Button>
                    <Button type="button" variant="outline" disabled={busyId === request.id} onClick={() => void decide(request.id, "failed")} className="rounded-full border-destructive/30 text-destructive hover:bg-destructive/10">
                      <X aria-hidden />Reject
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}