DROP POLICY "Anyone can submit a contact lead" ON public.contact_leads;

CREATE POLICY "Anyone can submit a valid contact lead"
  ON public.contact_leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(btrim(name)) BETWEEN 2 AND 100
    AND length(btrim(email)) BETWEEN 3 AND 255
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(btrim(service)) BETWEEN 1 AND 100
    AND length(btrim(message)) BETWEEN 10 AND 2000
    AND (company IS NULL OR length(company) <= 150)
    AND (source IS NULL OR length(source) <= 100)
    AND (referrer IS NULL OR length(referrer) <= 500)
    AND (user_agent IS NULL OR length(user_agent) <= 500)
    AND (ip_hash IS NULL OR length(ip_hash) <= 128)
    AND status = 'new'
  );