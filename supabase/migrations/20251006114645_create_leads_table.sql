/*
  # Create leads table for email capture

  1. New Tables
    - `leads`
      - `id` (uuid, primary key) - Unique identifier for each lead
      - `email` (text, required) - Email address of the lead
      - `name` (text, optional) - Name of the lead
      - `source` (text, required) - Source identifier (e.g., 'bibeex-chat')
      - `utm_params` (jsonb, optional) - UTM tracking parameters
      - `created_at` (timestamptz) - Timestamp of lead creation
      - `updated_at` (timestamptz) - Timestamp of last update
  
  2. Security
    - Enable RLS on `leads` table
    - Add policy for service role to insert leads (public endpoint access)
  
  3. Indexes
    - Index on email for faster lookups
    - Index on created_at for time-based queries
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  name text,
  source text NOT NULL DEFAULT 'bibeex-chat',
  utm_params jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

-- Create index on created_at for time-based queries
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

-- Enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow service role to insert leads (for API endpoint)
CREATE POLICY "Service role can insert leads"
  ON leads
  FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Allow service role to read leads (for admin purposes)
CREATE POLICY "Service role can read leads"
  ON leads
  FOR SELECT
  TO service_role
  USING (true);