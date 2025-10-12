-- Create GITEX form submissions table
CREATE TABLE IF NOT EXISTS gitex_form_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_gitex_form_submissions_email ON gitex_form_submissions(email);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_gitex_form_submissions_created_at ON gitex_form_submissions(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE gitex_form_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for form submissions)
CREATE POLICY "Allow public form submissions" ON gitex_form_submissions
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Create policy to allow authenticated users to read all submissions (for admin)
CREATE POLICY "Allow authenticated users to read submissions" ON gitex_form_submissions
  FOR SELECT USING (auth.role() = 'authenticated');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_gitex_form_submissions_updated_at
  BEFORE UPDATE ON gitex_form_submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
