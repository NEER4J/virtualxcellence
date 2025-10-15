# GITEX Form Google Sheets Integration - Service Account Setup

## Overview
The Google Sheets API requires OAuth2 authentication with a service account, not just an API key. This guide will help you set up proper authentication.

## Step 1: Create a Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Select your project or create a new one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

## Step 2: Create Service Account

1. Go to "APIs & Services" > "Credentials" 
2. Click "Create Credentials" > "Service Account"
3. Fill in the details:
   - **Service account name**: `gitex-form-service`
   - **Service account ID**: `gitex-form-service`
   - **Description**: `Service account for GITEX form submissions`
4. Click "Create and Continue"
5. Skip the optional steps and click "Done"

## Step 3: Create and Download Key

1. In the Credentials page, find your service account
2. Click on the service account email
3. Go to the "Keys" tab
4. Click "Add Key" > "Create new key"
5. Choose "JSON" format
6. Download the JSON file (keep it secure!)

## Step 4: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "GITEX Form Submissions"
4. Add headers in row 1:
   - A1: Timestamp
   - B1: Name
   - C1: Email
   - D1: Phone
   - E1: Company
   - F1: Message
   - G1: Created At

## Step 5: Share Sheet with Service Account

1. In your Google Sheet, click "Share" (top right)
2. Add the service account email (from the JSON file)
3. Give it "Editor" permissions
4. Click "Send"

## Step 6: Get Sheet ID

1. The Sheet ID is in the URL: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`
2. Copy the SHEET_ID part

## Step 7: Environment Variables

Add these to your `.env.local`:

```env
# Google Sheets Configuration
GOOGLE_SHEET_ID=your_sheet_id_here
GOOGLE_SHEET_NAME=GITEX Form Submissions

# Service Account (base64 encoded JSON)
GOOGLE_SERVICE_ACCOUNT_JSON=eyJ0eXBlIjoic2VydmljZV9hY2NvdW50Iiwi...
```

## Step 8: Encode Service Account JSON

1. Take the downloaded JSON file
2. Convert it to base64:
   ```bash
   # On Windows (PowerShell)
   [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((Get-Content "path/to/your/service-account.json" -Raw)))
   
   # On Mac/Linux
   base64 -i path/to/your/service-account.json
   ```
3. Use the base64 string as `GOOGLE_SERVICE_ACCOUNT_JSON`

## Step 9: Update API Route

The API route will need to be updated to use the service account. For now, the form works without Google Sheets integration.

## Alternative: Simple Setup (No Service Account)

If you want to avoid the service account complexity, you can:

1. **Use the admin dashboard** to view submissions
2. **Export data as CSV** from the admin panel
3. **Manually import** to Google Sheets when needed

This approach is simpler and doesn't require Google API setup.

## Troubleshooting

### Common Issues:
1. **"API keys are not supported"** - You need service account, not API key
2. **"Permission denied"** - Service account needs access to the sheet
3. **"Sheet not found"** - Check the Sheet ID and name

### Testing:
1. Submit a test form
2. Check the database for the entry
3. Check Google Sheets for the new row
4. Check server logs for any errors

## Security Notes:
- Keep the service account JSON file secure
- Don't commit it to version control
- Use environment variables for production
- Consider rotating keys periodically
