CREATE TABLE public.access_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  amount_inr integer NOT NULL DEFAULT 50,
  payment_method text NOT NULL DEFAULT 'gpay',
  utr text NOT NULL,
  receipt_path text,
  status text NOT NULL DEFAULT 'pending',
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid,
  review_note text,
  access_started_at timestamptz,
  access_until timestamptz,
  CONSTRAINT access_payments_amount_check CHECK (amount_inr = 50),
  CONSTRAINT access_payments_method_check CHECK (payment_method = 'gpay'),
  CONSTRAINT access_payments_status_check CHECK (status IN ('pending', 'successful', 'failed')),
  CONSTRAINT access_payments_utr_check CHECK (char_length(btrim(utr)) BETWEEN 6 AND 80),
  CONSTRAINT access_payments_access_window_check CHECK (access_until IS NULL OR (access_started_at IS NOT NULL AND access_until > access_started_at))
);
GRANT SELECT, INSERT ON public.access_payments TO authenticated;
GRANT ALL ON public.access_payments TO service_role;
ALTER TABLE public.access_payments ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX access_payments_utr_unique_idx ON public.access_payments (lower(btrim(utr)));
CREATE UNIQUE INDEX access_payments_one_pending_per_user_idx ON public.access_payments (user_id) WHERE status = 'pending';
CREATE INDEX access_payments_user_submitted_idx ON public.access_payments (user_id, submitted_at DESC);
CREATE OR REPLACE FUNCTION public.has_current_access()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.access_payments
    WHERE user_id = auth.uid()
      AND status = 'successful'
      AND access_started_at <= now()
      AND access_until > now()
  )
$$;
REVOKE ALL ON FUNCTION public.has_current_access() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_current_access() TO authenticated, service_role;
CREATE POLICY "owners read own access payments" ON public.access_payments
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "owners submit pending access payments" ON public.access_payments
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND amount_inr = 50
    AND payment_method = 'gpay'
    AND status = 'pending'
    AND reviewed_at IS NULL
    AND reviewed_by IS NULL
    AND review_note IS NULL
    AND access_started_at IS NULL
    AND access_until IS NULL
    AND NOT public.has_current_access()
    AND (receipt_path IS NULL OR receipt_path LIKE auth.uid()::text || '/%')
  );
CREATE POLICY "active access required for activity_log" ON public.activity_log AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for captures" ON public.captures AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for cart_items" ON public.cart_items AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for order_items" ON public.order_items AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for orders" ON public.orders AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for products" ON public.products AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "paid access blocks anonymous catalog" ON public.products AS RESTRICTIVE
  FOR SELECT TO anon USING (false);
CREATE POLICY "active access required for profiles" ON public.profiles AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for sell_requests" ON public.sell_requests AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "active access required for wishlist_items" ON public.wishlist_items AS RESTRICTIVE
  FOR ALL TO authenticated USING (public.has_current_access()) WITH CHECK (public.has_current_access());
CREATE POLICY "paid access required for farming storage" ON storage.objects AS RESTRICTIVE
  FOR ALL TO authenticated
  USING (bucket_id NOT IN ('captures', 'crop-photos') OR public.has_current_access())
  WITH CHECK (bucket_id NOT IN ('captures', 'crop-photos') OR public.has_current_access());
CREATE POLICY "payment owners read their proof" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'access-payment-proofs' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "payment owners upload their proof" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'access-payment-proofs' AND auth.uid()::text = (storage.foldername(name))[1]);