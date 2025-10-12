import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import crypto from 'crypto';

interface GitexFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

// Function to create JWT for service account authentication
async function createJWT(serviceAccount: {
  client_email: string;
  private_key: string;
}): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = {
    alg: 'RS256',
    typ: 'JWT'
  };

  const payload = {
    iss: serviceAccount.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  };

  const encodedHeader = Buffer.from(JSON.stringify(header)).toString('base64url');
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(`${encodedHeader}.${encodedPayload}`)
    .sign(serviceAccount.private_key, 'base64url');

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

export async function POST(request: NextRequest) {
  try {
    const body: GitexFormData = await request.json();
    const { name, email, phone, company, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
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

    // Create Supabase client
    const supabase = createClient();

    // Insert into database
    const { data: dbResult, error: dbError } = await supabase
      .from('gitex_form_submissions')
      .insert([
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone?.trim() || null,
          company: company?.trim() || null,
          message: message.trim(),
        },
      ])
      .select();

    if (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json(
        { error: 'Failed to save form submission' },
        { status: 500 }
      );
    }

    // Send to Google Sheets
    try {
      const SHEET_ID = process.env.GOOGLE_SHEET_ID;
      const SHEET_NAME = process.env.GOOGLE_SHEET_NAME || 'GITEX Form Submissions';
      const SERVICE_ACCOUNT_JSON = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
      
      if (SHEET_ID && SERVICE_ACCOUNT_JSON) {
        // Decode base64 and parse the service account JSON
        const decodedJson = Buffer.from(SERVICE_ACCOUNT_JSON, 'base64').toString('utf-8');
        const serviceAccount = JSON.parse(decodedJson);
        
        // Get access token using service account
        const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
            assertion: await createJWT(serviceAccount),
          }),
        });

        if (!tokenResponse.ok) {
          throw new Error('Failed to get access token');
        }

        const tokenData = await tokenResponse.json();
        const accessToken = tokenData.access_token;

        // Prepare the data for Google Sheets
        const values = [
          [
            new Date().toISOString(),
            name.trim(),
            email.trim(),
            phone?.trim() || '',
            company?.trim() || '',
            message.trim(),
            new Date().toLocaleString('en-US', { timeZone: 'UTC' })
          ]
        ];

        // Append data to Google Sheets
        // Use the default sheet (Sheet1) or the specified sheet name
        const sheetRange = SHEET_NAME === 'GITEX Form Submissions' ? 'Sheet1!A:G' : `${SHEET_NAME}!A:G`;
        const sheetsUrl = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${sheetRange}:append?valueInputOption=USER_ENTERED`;

        const sheetsResponse = await fetch(sheetsUrl, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            values: values,
          }),
        });

        if (!sheetsResponse.ok) {
          const errorText = await sheetsResponse.text();
          console.error('Google Sheets API error:', errorText);
        } else {
          console.log('Successfully saved to Google Sheets');
        }
      } else {
        console.log('Google Sheets not configured - data saved to database only');
      }
    } catch (sheetsError) {
      console.error('Google Sheets error:', sheetsError);
      // Don't fail the request if Google Sheets fails
    }

    // Send email notification
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_URL || 'http://localhost:3000';
      const emailResponse = await fetch(`${baseUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone?.trim() || '',
          message: `GITEX Form Submission\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone?.trim() || 'Not provided'}\nCompany: ${company?.trim() || 'Not provided'}\nMessage: ${message.trim()}`,
          subject: 'New GITEX Form Submission',
        }),
      });

      if (!emailResponse.ok) {
        console.error('Email error:', await emailResponse.text());
        // Don't fail the request if email fails
      }
    } catch (emailError) {
      console.error('Email error:', emailError);
      // Don't fail the request if email fails
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Form submitted successfully',
        id: dbResult?.[0]?.id 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('GITEX form submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
