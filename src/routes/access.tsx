import { useState } from "react";
import { createFileRoute, Link, redirect, useRouter } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ACCESS_AMOUNT_INR } from "@/lib/access";
import { ACCESS_PAYMENT_UPI_ID } from "@/lib/access-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSite } from "@/site/SiteProvider";

export const Route = createFileRoute("/access")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Weekly Access — Agri on Hands" },
      { name: "description", content: "Request seven days of Agri on Hands access with a ₹50 GPay transfer, reviewed against bank records." },
      { property: "og:title", content: "Weekly Access — Agri on Hands" },
      { property: "og:description", content: "Submit your GPay reference for manual bank-record verification." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: async () => {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) throw redirect({ to: "/auth/buyer-login" });

    const now = new Date().toISOString();
    const [{ data: activePass, error: accessError }, { data: requests, error: requestError }, { data: reviewerRole, error: roleError }] =
      await Promise.all([
        supabase
          .from("access_payments")
          .select("id")
          .eq("user_id", userData.user.id)
          .eq("status", "successful")
          .lte("access_started_at", now)
          .gt("access_until", now)
          .limit(1)
          .maybeSingle(),
        supabase
          .from("access_payments")
          .select("id, amount_inr, payment_method, utr, receipt_path, status, submitted_at, reviewed_at, review_note, access_started_at, access_until")
          .eq("user_id", userData.user.id)
          .order("submitted_at", { ascending: false })
          .limit(10),
        supabase
          .from("user_roles")
          .select("id")
          .eq("user_id", userData.user.id)
          .eq("role", "payment_reviewer")
          .limit(1)
          .maybeSingle(),
      ]);

    if (accessError || requestError || roleError) {
      throw new Error("Access details could not be loaded. Please try again.");
    }
    if (activePass) throw redirect({ to: "/marketplace" });

    return { userId: userData.user.id, requests: requests ?? [], isReviewer: Boolean(reviewerRole) };
  },
  component: AccessPage,
});

const accessCopy = {
  en: {
    kicker: "Agri on Hands access",
    title: "One week of farm tools",
    intro: "Pay ₹50 once for seven days of access. It does not renew automatically.",
    destination: "GPay payment details",
    missing: "Payment details are being configured. Please do not send money until the destination appears here. If you already paid using details shared with you, submit the UTR below for checking.",
    openPay: "Open UPI app",
    upiId: "UPI ID",
    utr: "GPay transaction ID / UTR",
    utrHint: "Enter the reference shown in your GPay receipt. The request stays pending until checked against bank records.",
    proof: "Payment screenshot (optional)",
    submit: "Send for verification",
    submitting: "Sending…",
    noAuto: "Access starts only after a reviewer confirms the transfer. A screenshot or UTR alone never unlocks the site.",
    reviewer: "Review access requests",
    request: "Latest request",
    history: "Recent requests",
    pending: "Waiting for bank-record check",
    alreadyPending: "You already have a payment request waiting for review. You can send another request after it is reviewed.",
    successful: "Verified",
    failed: "Not verified",
    ref: "Reference",
    sent: "Sent",
    reviewerNote: "Reviewer note",
    errorDuplicate: "That UTR is already attached to a request. Check the reference and try again.",
    genericError: "Could not send this request. Check your details and try again.",
    badFile: "Choose an image smaller than 5 MB.",
    success: "Request sent. Access will begin only after the bank transfer is verified.",
  },
  ta: {
    kicker: "Agri on Hands அணுகல்",
    title: "ஒரு வார விவசாயக் கருவிகள்",
    intro: "₹50 ஒருமுறை செலுத்தி 7 நாட்கள் பயன்படுத்துங்கள். தானாக புதுப்பிக்கப்படாது.",
    destination: "GPay செலுத்தும் விவரங்கள்",
    missing: "செலுத்தும் விவரங்கள் அமைக்கப்படுகின்றன. இங்கே கணக்கு காட்டப்படும் வரை பணம் அனுப்ப வேண்டாம். ஏற்கனவே வழங்கப்பட்ட விவரங்களுக்கு பணம் அனுப்பியிருந்தால், கீழே UTR-ஐ சமர்ப்பிக்கவும்.",
    openPay: "UPI செயலியைத் திறக்கவும்",
    upiId: "UPI ID",
    utr: "GPay பரிவர்த்தனை எண் / UTR",
    utrHint: "GPay ரசீதில் உள்ள எண்ணை உள்ளிடுங்கள். வங்கி பதிவுடன் சரிபார்க்கும் வரை கோரிக்கை நிலுவையில் இருக்கும்.",
    proof: "பணம் செலுத்திய படம் (விருப்பம்)",
    submit: "சரிபார்ப்புக்கு அனுப்பவும்",
    submitting: "அனுப்புகிறது…",
    noAuto: "பரிவர்த்தனையை மதிப்பாய்வாளர் உறுதிப்படுத்திய பிறகே அணுகல் தொடங்கும். படம் அல்லது UTR மட்டும் தளத்தைத் திறக்காது.",
    reviewer: "அணுகல் கோரிக்கைகளைப் பார்க்கவும்",
    request: "சமீபத்திய கோரிக்கை",
    history: "சமீபத்திய கோரிக்கைகள்",
    pending: "வங்கி பதிவுடன் சரிபார்க்கப்படுகிறது",
    alreadyPending: "உங்கள் பணம் செலுத்திய கோரிக்கை மதிப்பாய்வுக்காக காத்திருக்கிறது. அது முடிந்த பிறகு புதிய கோரிக்கையை அனுப்பலாம்.",
    successful: "சரிபார்க்கப்பட்டது",
    failed: "சரிபார்க்கப்படவில்லை",
    ref: "குறிப்பு எண்",
    sent: "அனுப்பிய நேரம்",
    reviewerNote: "மதிப்பாய்வு குறிப்பு",
    errorDuplicate: "இந்த UTR ஏற்கனவே ஒரு கோரிக்கையில் உள்ளது. எண்ணைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    genericError: "கோரிக்கையை அனுப்ப முடியவில்லை. விவரங்களைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    badFile: "5 MB-க்கும் குறைவான படத்தைத் தேர்வு செய்யுங்கள்.",
    success: "கோரிக்கை அனுப்பப்பட்டது. வங்கி பரிவர்த்தனை உறுதிசெய்த பிறகே அணுகல் தொடங்கும்.",
  },
  hi: {
    kicker: "Agri on Hands एक्सेस",
    title: "एक सप्ताह के खेती उपकरण",
    intro: "₹50 एक बार देकर सात दिन उपयोग करें। अपने-आप नवीनीकरण नहीं होगा।",
    destination: "GPay भुगतान विवरण",
    missing: "भुगतान विवरण तैयार किए जा रहे हैं। यहाँ भुगतान जानकारी दिखने तक पैसे न भेजें। यदि आपने पहले से साझा किए गए विवरण पर भुगतान किया है, तो नीचे UTR भेजें।",
    openPay: "UPI ऐप खोलें",
    upiId: "UPI ID",
    utr: "GPay लेन-देन नंबर / UTR",
    utrHint: "GPay रसीद पर दिखने वाला नंबर डालें। बैंक रिकॉर्ड से जाँच होने तक अनुरोध लंबित रहेगा।",
    proof: "भुगतान का स्क्रीनशॉट (वैकल्पिक)",
    submit: "जाँच के लिए भेजें",
    submitting: "भेजा जा रहा है…",
    noAuto: "समीक्षक द्वारा भुगतान की पुष्टि के बाद ही एक्सेस शुरू होगा। केवल स्क्रीनशॉट या UTR से साइट नहीं खुलेगी।",
    reviewer: "एक्सेस अनुरोध देखें",
    request: "नवीनतम अनुरोध",
    history: "हाल के अनुरोध",
    pending: "बैंक रिकॉर्ड की जाँच बाकी है",
    alreadyPending: "आपका भुगतान अनुरोध जाँच के लिए लंबित है। इसकी समीक्षा के बाद नया अनुरोध भेज सकते हैं।",
    successful: "सत्यापित",
    failed: "सत्यापित नहीं",
    ref: "संदर्भ नंबर",
    sent: "भेजा गया",
    reviewerNote: "समीक्षक की टिप्पणी",
    errorDuplicate: "यह UTR पहले से अनुरोध में है। नंबर जाँचकर फिर कोशिश करें।",
    genericError: "अनुरोध नहीं भेजा जा सका। विवरण जाँचकर फिर कोशिश करें।",
    badFile: "5 MB से छोटी तस्वीर चुनें।",
    success: "अनुरोध भेज दिया गया। बैंक भुगतान की पुष्टि के बाद ही एक्सेस शुरू होगा।",
  },
} as const;

function AccessPage() {
  const { userId, requests, isReviewer } = Route.useRouteContext();
  const { lang } = useSite();
  const router = useRouter();
  const copy = accessCopy[lang];
  const [utr, setUtr] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);
  const [currentRequest, setCurrentRequest] = useState<(typeof requests)[number] | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);
  const locale = lang === "ta" ? "ta-IN" : lang === "hi" ? "hi-IN" : "en-IN";

  async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setBusy(true);

    if (receipt && (receipt.size > 5 * 1024 * 1024 || !receipt.type.startsWith("image/"))) {
      setNotice(copy.badFile);
      setNoticeIsError(true);
      setBusy(false);
      return;
    }

    let receiptPath: string | null = null;
    if (receipt) {
      const safeName = receipt.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      receiptPath = `${userId}/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from("access-payment-proofs")
        .upload(receiptPath, receipt, { contentType: receipt.type, upsert: false });
      if (uploadError) {
        setNotice(copy.genericError);
        setNoticeIsError(true);
        setBusy(false);
        return;
      }
    }

    const insertValues = {
      user_id: userId,
      amount_inr: ACCESS_AMOUNT_INR,
      payment_method: "gpay",
      utr: utr.trim(),
      ...(receiptPath ? { receipt_path: receiptPath } : {}),
    };
    const { data, error } = await supabase
      .from("access_payments")
      .insert(insertValues)
      .select("id, amount_inr, payment_method, utr, receipt_path, status, submitted_at, reviewed_at, review_note, access_started_at, access_until")
      .single();

    setBusy(false);
    if (error || !data) {
      setNotice(error?.code === "23505" ? copy.errorDuplicate : copy.genericError);
      setNoticeIsError(true);
      return;
    }

    setCurrentRequest(data);
    setUtr("");
    setReceipt(null);
    setNotice(copy.success);
    setNoticeIsError(false);
    await router.invalidate();
  }

  const visibleRequests = currentRequest
    ? [currentRequest, ...requests.filter((request) => request.id !== currentRequest.id)]
    : requests;
  const pendingRequest = visibleRequests.find((request) => request.status === "pending");
  const upiLink = ACCESS_PAYMENT_UPI_ID
    ? `upi://pay?pa=${encodeURIComponent(ACCESS_PAYMENT_UPI_ID)}&am=${ACCESS_AMOUNT_INR}&cu=INR&tn=${encodeURIComponent("7-day website access")}`
    : null;

  return (
    <section className="container-page py-10 md:py-16">
      <header className="mx-auto mb-8 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-grass-600">{copy.kicker}</p>
        <h1 className="mt-3 text-4xl text-leaf-gradient md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>{copy.title}</h1>
        <p className="mt-3 text-sm text-grass-700 md:text-base">{copy.intro}</p>
      </header>

      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="glass rounded-3xl p-5 md:p-7" aria-labelledby="payment-details-heading">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-grass-800 text-grass-50"><ShieldCheck aria-hidden className="size-5" /></span>
            <div>
              <h2 id="payment-details-heading" className="text-lg font-semibold text-grass-900">{copy.destination}</h2>
              <p className="mt-1 text-sm text-grass-700">₹{ACCESS_AMOUNT_INR} · 7 days</p>
            </div>
          </div>
          {ACCESS_PAYMENT_UPI_ID && upiLink ? (
            <div className="mt-5 rounded-2xl border border-grass-800/10 bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-grass-600">{copy.upiId}</p>
              <p className="mt-1 break-all font-semibold text-grass-900">{ACCESS_PAYMENT_UPI_ID}</p>
              <Button asChild className="mt-4 rounded-full bg-grass-800 text-grass-50 hover:bg-grass-900">
                <a href={upiLink}><ArrowUpRight aria-hidden />{copy.openPay}</a>
              </Button>
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-sun-500/30 bg-sun-500/10 p-4 text-sm leading-relaxed text-grass-900">{copy.missing}</p>
          )}
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-grass-700">
            <Clock3 aria-hidden className="mt-0.5 size-4 shrink-0" />{copy.noAuto}
          </p>
          {isReviewer && (
            <Button asChild variant="outline" className="mt-5 rounded-full border-grass-800/20 text-grass-800">
              <Link to="/payment-review">{copy.reviewer}</Link>
            </Button>
          )}
        </section>

        <section className="glass rounded-3xl p-5 md:p-7">
          <h2 className="text-lg font-semibold text-grass-900">{copy.utr}</h2>
          <p className="mt-2 text-sm leading-relaxed text-grass-700">{copy.utrHint}</p>
          {pendingRequest ? (
            <p role="status" className="mt-5 rounded-2xl bg-sun-500/15 p-4 text-sm leading-relaxed text-grass-900">{copy.alreadyPending}</p>
          ) : (
            <form onSubmit={submitRequest} className="mt-5 space-y-4">
              <label className="block text-sm font-medium text-grass-800" htmlFor="access-utr">
                {copy.utr}
                <Input
                  id="access-utr"
                  required
                  minLength={6}
                  maxLength={80}
                  value={utr}
                  onChange={(event) => setUtr(event.target.value)}
                  className="mt-1.5 border-grass-800/15 bg-white/80"
                  autoComplete="off"
                />
              </label>
              <label className="block text-sm font-medium text-grass-800" htmlFor="access-receipt">
                {copy.proof}
                <Input
                  id="access-receipt"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => setReceipt(event.target.files?.[0] ?? null)}
                  className="mt-1.5 h-auto min-h-10 border-grass-800/15 bg-white/80 py-2"
                />
              </label>
              {notice && <p role={noticeIsError ? "alert" : "status"} className={`text-sm ${noticeIsError ? "text-destructive" : "text-grass-800"}`}>{notice}</p>}
              <Button type="submit" disabled={busy} className="w-full rounded-full bg-grass-800 text-grass-50 hover:bg-grass-900">
                {busy ? copy.submitting : copy.submit}
              </Button>
            </form>
          )}
        </section>
      </div>

      {visibleRequests.length > 0 && (
        <section className="mx-auto mt-10 max-w-5xl" aria-labelledby="access-history-heading">
          <h2 id="access-history-heading" className="mb-4 text-xl font-semibold text-grass-900">{copy.history}</h2>
          <div className="divide-y divide-grass-800/10 rounded-2xl border border-grass-800/10 bg-white/70">
            {visibleRequests.map((request, index) => {
              const statusLabel = request.status === "successful" ? copy.successful : request.status === "failed" ? copy.failed : copy.pending;
              return (
                <article key={request.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-semibold text-grass-900">{index === 0 ? copy.request : statusLabel} · ₹{request.amount_inr}</p>
                    <p className="mt-1 break-all text-xs text-grass-700">{copy.ref}: {request.utr}</p>
                    <p className="mt-1 text-xs text-grass-600">{copy.sent}: {new Date(request.submitted_at).toLocaleString(locale)}</p>
                    {request.review_note && <p className="mt-1 text-sm text-grass-700">{copy.reviewerNote}: {request.review_note}</p>}
                  </div>
                  <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${request.status === "successful" ? "bg-grass-100 text-grass-800" : request.status === "failed" ? "bg-destructive/10 text-destructive" : "bg-sun-500/20 text-grass-900"}`}>
                    {statusLabel}
                  </span>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}