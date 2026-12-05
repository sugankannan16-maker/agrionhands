import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createAccessWindow } from "@/lib/access";

export const listPendingAccessPayments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isReviewer, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "payment_reviewer",
    });
    if (roleError || !isReviewer) {
      throw new Error("Payment reviewer access is required.");
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("access_payments")
      .select("id, user_id, amount_inr, utr, receipt_path, submitted_at")
      .eq("status", "pending")
      .order("submitted_at", { ascending: true })
      .limit(100);

    if (error) {
      throw new Error("Pending payment requests could not be loaded.");
    }

    return Promise.all(
      (rows ?? []).map(async (row) => {
        let receiptUrl: string | null = null;
        if (row.receipt_path) {
          const { data } = await supabaseAdmin.storage
            .from("access-payment-proofs")
            .createSignedUrl(row.receipt_path, 600);
          receiptUrl = data?.signedUrl ?? null;
        }

        return {
          id: row.id,
          userId: row.user_id,
          amountInr: row.amount_inr,
          utr: row.utr,
          submittedAt: row.submitted_at,
          receiptUrl,
        };
      }),
    );
  });

const reviewSchema = z.object({
  paymentId: z.string().uuid(),
  decision: z.enum(["successful", "failed"]),
  bankMatchConfirmed: z.boolean(),
  note: z.string().max(500),
});

export const reviewAccessPayment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => reviewSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: isReviewer, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "payment_reviewer",
    });
    if (roleError || !isReviewer) {
      throw new Error("Payment reviewer access is required.");
    }
    if (data.decision === "successful" && !data.bankMatchConfirmed) {
      throw new Error("Confirm the bank-record match before granting access.");
    }
    if (data.decision === "failed" && !data.note.trim()) {
      throw new Error("A short reason is required when rejecting a request.");
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const reviewedAt = new Date();
    const note = data.note.trim() || "Bank record matched and confirmed by reviewer.";
    const fields =
      data.decision === "successful"
        ? {
            status: "successful",
            reviewed_at: reviewedAt.toISOString(),
            reviewed_by: context.userId,
            review_note: note,
            access_started_at: createAccessWindow(reviewedAt).startsAt.toISOString(),
            access_until: createAccessWindow(reviewedAt).endsAt.toISOString(),
          }
        : {
            status: "failed",
            reviewed_at: reviewedAt.toISOString(),
            reviewed_by: context.userId,
            review_note: note,
            access_started_at: null,
            access_until: null,
          };

    const { data: reviewed, error } = await supabaseAdmin
      .from("access_payments")
      .update(fields)
      .eq("id", data.paymentId)
      .eq("status", "pending")
      .select("id, status, access_started_at, access_until")
      .maybeSingle();

    if (error || !reviewed) {
      throw new Error("This request was already reviewed or could not be updated.");
    }

    return reviewed;
  });