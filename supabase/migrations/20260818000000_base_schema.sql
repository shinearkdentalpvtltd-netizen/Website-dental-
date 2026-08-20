-- Base schema for the Shine Ark Dental site.
--
-- The later migration (20260818154636) hardens policies on booking_requests,
-- insurance_verifications and profiles, but nothing in this repo ever created
-- them -- they were provisioned out of band, so a fresh `supabase db reset`
-- failed on the first DROP POLICY. This migration back-fills those objects and
-- is timestamped ahead of the hardening pass so it applies first.
--
-- Everything here is written idempotently: it is safe to apply to a project
-- where some of these objects already exist.

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT TO authenticated
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

-- Mirrors every new auth.users row into public.profiles.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (
    NEW.id,
    NULLIF(NEW.raw_user_meta_data ->> 'display_name', ''),
    NULLIF(NEW.raw_user_meta_data ->> 'avatar_url', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ---------------------------------------------------------------------------
-- booking_requests
--
-- Appointment requests from /contact. Deliberately has no anon INSERT policy:
-- writes go through the send-booking-email server function using the service
-- role, so the publishable key cannot be used to spray rows into this table.
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  preferred_date date,
  preferred_time text NOT NULL,
  preferred_time_slot text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS booking_requests_created_at_idx
  ON public.booking_requests (created_at DESC);

ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

GRANT ALL ON public.booking_requests TO service_role;

-- ---------------------------------------------------------------------------
-- insurance_verifications
--
-- Benefit checks from /insurance. The hardening migration replaces the INSERT
-- policy below with a length-constrained version; this one exists so the DROP
-- POLICY there has something to drop.
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.insurance_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  date_of_birth date,
  email text NOT NULL,
  phone text NOT NULL,
  carrier text NOT NULL,
  member_id text NOT NULL,
  group_number text,
  subscriber_name text,
  subscriber_dob date,
  relationship_to_subscriber text,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS insurance_verifications_created_at_idx
  ON public.insurance_verifications (created_at DESC);

ALTER TABLE public.insurance_verifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit an insurance verification" ON public.insurance_verifications;
CREATE POLICY "Anyone can submit an insurance verification"
ON public.insurance_verifications FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending');

GRANT INSERT ON public.insurance_verifications TO anon, authenticated;
GRANT ALL ON public.insurance_verifications TO service_role;

-- ---------------------------------------------------------------------------
-- newsletter_subscribers
--
-- Backs the footer subscribe form, which until now discarded every address.
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  source text NOT NULL DEFAULT 'site_footer',
  status text NOT NULL DEFAULT 'subscribed',
  created_at timestamptz NOT NULL DEFAULT now(),
  unsubscribed_at timestamptz
);

-- Case-insensitive uniqueness so re-subscribing is an idempotent upsert.
CREATE UNIQUE INDEX IF NOT EXISTS newsletter_subscribers_email_key
  ON public.newsletter_subscribers (lower(email));

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT ALL ON public.newsletter_subscribers TO service_role;
