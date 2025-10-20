-- Migration: Create instructions history table
-- Description: Stores generated instruction records for admin tracking

CREATE TABLE IF NOT EXISTS instructions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_id VARCHAR(100) NOT NULL,
    form_data JSONB NOT NULL,
    pdf_url VARCHAR(1000) NOT NULL,
    pdf_filename VARCHAR(255) NOT NULL,
    recipient_emails TEXT[] NOT NULL,
    sender_name VARCHAR(255),
    sender_email VARCHAR(255),
    send_status VARCHAR(50) DEFAULT 'pending',
    send_attempts INTEGER DEFAULT 0,
    sent_at TIMESTAMP WITH TIME ZONE,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for common queries
CREATE INDEX IF NOT EXISTS idx_instructions_site_id ON instructions(site_id);
CREATE INDEX IF NOT EXISTS idx_instructions_created_at ON instructions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_instructions_send_status ON instructions(send_status);
CREATE INDEX IF NOT EXISTS idx_instructions_sent_at ON instructions(sent_at DESC);

-- Create GIN index for JSONB form_data searches
CREATE INDEX IF NOT EXISTS idx_instructions_form_data ON instructions USING GIN (form_data);

-- Create updated_at trigger
CREATE TRIGGER update_instructions_updated_at
    BEFORE UPDATE ON instructions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments for documentation
COMMENT ON TABLE instructions IS 'Stores history of generated site instructions';
COMMENT ON COLUMN instructions.form_data IS 'Complete form data submitted by user in JSON format';
COMMENT ON COLUMN instructions.pdf_url IS 'S3 URL or path to the generated PDF document';
COMMENT ON COLUMN instructions.send_status IS 'Email delivery status: pending, sent, failed';
COMMENT ON COLUMN instructions.send_attempts IS 'Number of times email delivery was attempted';

