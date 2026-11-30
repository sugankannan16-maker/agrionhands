# Secure Paid Access for Agri On Hands

## Goal
Keep existing sign-in and farming features, while requiring a trusted payment confirmation before any signed-in user can open the main website.

## Plan
1. Add a dedicated access-payment screen after login and registration, with the confirmed one-time fee, checkout instructions, clear Pending/Successful/Failed status, retry, and responsive styling that follows Agri On Hands.
2. Use the confirmed payment provider's hosted checkout and signed server-side confirmation. Keep screenshots and transaction IDs from being treated as proof; only a verified provider event can unlock access.
3. Store one payment/access record per user with amount, provider transaction reference, verification status, payment time, and access state. Apply least-privilege database grants and owner-only access, and make provider confirmations idempotent.
4. Protect the existing authenticated route group: verified users continue to the marketplace; other signed-in users are sent to the payment screen. Preserve login, registration, password recovery, buyer/seller selection, and all existing routes.
5. Test the locked, pending, verified, failed/retry, and duplicate-confirmation paths, then check the app's current build diagnostics.

## Depends on your answers
- The one-time fee is not specified yet.
- Paddle is the recommended secure checkout for this digital service; direct bank-transfer screenshots or UTRs cannot safely trigger access. Checkout setup and any bank-transfer UI will wait for your confirmation.

## Technical approach
Use the existing TanStack Start server-route pattern for provider callbacks, verify the provider signature before privileged writes, and keep application payment records in the public schema with explicit grants and row-level access policies. No secrets or payment credentials will be exposed in browser code.
