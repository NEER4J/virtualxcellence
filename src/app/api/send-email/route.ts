import { NextRequest, NextResponse } from 'next/server';
import { emailService, emailTexts, websiteName } from '@/lib/email';
import { createClient as createServiceClient } from '@supabase/supabase-js';
import { bundles } from '@/content';
import { isTopic } from '@/content/topics';
import { isLocale, type Locale } from '@/i18n/config';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  company?: string;
  country?: string;
  topic?: string;
  timeline?: string;
  /** The version of the site the form was sent from. */
  locale?: string;
}

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** The answers to the timeline question are sent as shown, so they are put back into English for the company. */
const englishTimeline = (timeline: string, from: Locale) => {
  const i = bundles[from].ui.form.timelines.indexOf(timeline);
  return bundles.en.ui.form.timelines[i] || timeline;
};

/**
 * The leads table has one message column, so qualification details go at the top of it.
 * The company reads them in English, with the version of the site. The visitor's own copy is in their language.
 */
const composeMessage = (body: ContactFormData, from: Locale, reader: 'company' | 'visitor') => {
  const own = reader === 'visitor', language = own ? from : 'en', labels = emailTexts[language].labels, timeline = text(body.timeline, 60);
  const details = [
    ...(own ? [] : [['Website', websiteName[from]]]),
    [labels.organization, text(body.company, 160)],
    [labels.country, text(body.country, 80)],
    [labels.topic, isTopic(body.topic) ? bundles[language].ui.topics[body.topic] : ''],
    [labels.timeline, own ? timeline : englishTimeline(timeline, from)],
  ].filter(([, value]) => value);
  const header = details.map(([label, value]) => `${label}: ${value}`).join('\n');
  return [header, text(body.message, 5000)].filter(Boolean).join('\n\n');
};

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();
    const name = text(body.name, 120);
    const email = text(body.email, 200);
    const phone = text(body.phone, 40);
    const locale = isLocale(body.locale) ? body.locale : 'en';
    const message = text(body.message, 5000) && composeMessage(body, locale, 'company');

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
      emailService.sendCustomerConfirmation({ ...emailData, message: composeMessage(body, locale, 'visitor') }, locale),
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
