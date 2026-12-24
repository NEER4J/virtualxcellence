import { NextRequest, NextResponse } from 'next/server';
import { emailService } from '@/lib/email';
import { createClient as createServiceClient } from '@supabase/supabase-js';
import { isTopic, topics } from '@/content/topics';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  company?: string;
  country?: string;
  topic?: string;
  timeline?: string;
}

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** The leads table has one message column, so qualification details go at the top of it. */
const composeMessage = (body: ContactFormData) => {
  const details = [
    ['Organization', text(body.company, 160)],
    ['Country', text(body.country, 80)],
    ['Topic', isTopic(body.topic) ? topics[body.topic] : ''],
    ['Timeline', text(body.timeline, 60)],
  ].filter(([, value]) => value);
  const header = details.map(([label, value]) => `${label}: ${value}`).join('\n');
  return [header, text(body.message, 5000)].filter(Boolean).join('\n\n');
};

export async function POST(request: NextRequest) {
  try {
    // Log environment variables (without sensitive data)
    console.log('Environment check:', {
      hasSMTPHost: !!process.env.SMTP_HOST,
      hasSMTPUser: !!process.env.SMTP_USER,
      hasSMTPPass: !!process.env.SMTP_PASS,
      hasAdminEmail: !!process.env.ADMIN_EMAIL,
      smtpHost: process.env.SMTP_HOST,
      smtpUser: process.env.SMTP_USER,
      adminEmail: process.env.ADMIN_EMAIL
    });

    const body: ContactFormData = await request.json();
    const name = text(body.name, 120);
    const email = text(body.email, 200);
    const phone = text(body.phone, 40);
    const message = text(body.message, 5000) && composeMessage(body);

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and message are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Save to database first
    // Use service role client to bypass RLS
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    
    const supabase = createServiceClient(supabaseUrl, supabaseServiceKey);
    
    // Basic insert data without status field to avoid column errors
    const insertData = {
      name,
      email,
      phone: phone || null,
      message,
      source: 'Contact Form'
    };

    const { error: dbError } = await supabase
      .from('leads')
      .insert(insertData)
      .select();

    if (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json(
        { error: 'Failed to save contact information' },
        { status: 500 }
      );
    }

    // Send emails
    const emailData = { name, email, phone, message };
    
    // Send both emails in parallel
    const [customerEmailSent, adminEmailSent] = await Promise.all([
      emailService.sendCustomerConfirmation(emailData),
      emailService.sendAdminNotification(emailData)
    ]);

    // Log email results
    console.log('Email sending results:', {
      customerEmailSent,
      adminEmailSent,
      timestamp: new Date().toISOString()
    });

    // Return success even if one email fails (database save is the critical part)
    return NextResponse.json({
      success: true,
      message: 'Contact form submitted successfully',
      emailStatus: {
        customerEmailSent,
        adminEmailSent
      }
    });

  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
