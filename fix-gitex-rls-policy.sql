-- Fix RLS policy for GITEX form submissions
-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Allow public form submissions" ON gitex_form_submissions;

-- Create new policy that allows both anonymous and authenticated users to insert
CREATE POLICY "Allow public form submissions" ON gitex_form_submissions
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Also create a policy for service role (in case needed)
CREATE POLICY "Allow service role inserts" ON gitex_form_submissions
  FOR INSERT TO service_role WITH CHECK (true);
