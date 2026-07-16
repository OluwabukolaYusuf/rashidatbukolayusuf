CREATE TABLE public.contact_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  service text NOT NULL,
  message text NOT NULL,
  source text,
  referrer text,
  user_agent text,
  ip_hash text,
  status text NOT NULL DEFAULT 'new'
);

GRANT INSERT ON public.contact_leads TO anon, authenticated;
GRANT ALL ON public.contact_leads TO service_role;

ALTER TABLE public.contact_leads ENABLE ROW LEVEL SECURITY;

-- Anyone (including unauthenticated visitors) may submit a lead.
CREATE POLICY "Anyone can submit a contact lead"
  ON public.contact_leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- No SELECT / UPDATE / DELETE policies: reads are done server-side via
-- the service role, so lead data is never exposed to the Data API.

CREATE INDEX contact_leads_created_at_idx ON public.contact_leads (created_at DESC);
CREATE INDEX contact_leads_service_idx ON public.contact_leads (service);
CREATE INDEX contact_leads_source_idx ON public.contact_leads (source);