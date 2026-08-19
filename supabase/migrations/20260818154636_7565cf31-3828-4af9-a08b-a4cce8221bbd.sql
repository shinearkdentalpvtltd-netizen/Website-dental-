DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'staff', 'user');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- Admin/staff read access on submissions (inline check, no SECURITY DEFINER function)
DROP POLICY IF EXISTS "Staff can view booking requests" ON public.booking_requests;
CREATE POLICY "Staff can view booking requests"
ON public.booking_requests FOR SELECT TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role IN ('admin','staff')
));

DROP POLICY IF EXISTS "Staff can view insurance verifications" ON public.insurance_verifications;
CREATE POLICY "Staff can view insurance verifications"
ON public.insurance_verifications FOR SELECT TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_roles ur
  WHERE ur.user_id = auth.uid() AND ur.role IN ('admin','staff')
));

GRANT SELECT ON public.booking_requests TO authenticated;
GRANT SELECT ON public.insurance_verifications TO authenticated;

-- Tighten the unrestricted insurance INSERT check
DROP POLICY IF EXISTS "Anyone can submit an insurance verification" ON public.insurance_verifications;
CREATE POLICY "Anyone can submit an insurance verification"
ON public.insurance_verifications FOR INSERT TO anon, authenticated
WITH CHECK (
  length(full_name) BETWEEN 1 AND 200
  AND length(email) BETWEEN 3 AND 320
  AND length(phone) BETWEEN 3 AND 50
  AND length(carrier) BETWEEN 1 AND 100
  AND length(member_id) BETWEEN 1 AND 100
  AND (group_number IS NULL OR length(group_number) <= 100)
  AND (subscriber_name IS NULL OR length(subscriber_name) <= 200)
  AND (relationship_to_subscriber IS NULL OR length(relationship_to_subscriber) <= 50)
  AND (notes IS NULL OR length(notes) <= 2000)
  AND status = 'pending'
);

-- SECURITY DEFINER trigger helper must not be callable from the API
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
