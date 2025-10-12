import { NextRequest, NextResponse } from 'next/server';

interface GitexSheetsData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  timestamp: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GitexSheetsData = await request.json();
    const { name, email, phone, company, message, timestamp } = body;

    // Google Sheets API configuration
    const SHEET_ID = process.env.GOOGLE_SHEET_ID;
    const SHEET_NAME = process.env.GOOGLE_SHEET_NAME || 'GITEX Form Submissions';
    const API_KEY = process.env.GOOGLE_SHEETS_API_KEY;

    if (!SHEET_ID || !API_KEY) {
      console.error('Missing Google Sheets configuration');
      return NextResponse.json(
        { error: 'Google Sheets not configured' },
        { status: 500 }
      );
    }

    // Prepare the data for Google Sheets
    const values = [
      [
        timestamp,
        name,
        email,
        phone,
        company,
        message,
        new Date().toLocaleString('en-US', { timeZone: 'UTC' })
      ]
    ];

    // Append data to Google Sheets
    const sheetsUrl = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A:G:append?valueInputOption=USER_ENTERED&key=${API_KEY}`;

    const response = await fetch(sheetsUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: values,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Google Sheets API error:', errorText);
      return NextResponse.json(
        { error: 'Failed to save to Google Sheets' },
        { status: 500 }
      );
    }

    const result = await response.json();
    console.log('Successfully saved to Google Sheets:', result);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Data saved to Google Sheets successfully' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Google Sheets integration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
