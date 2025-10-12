# GITEX Form Google Sheets Integration Setup

## Prerequisites
1. Google Cloud Console project
2. Google Sheets API enabled
3. A Google Sheet created for storing form submissions

## Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "GITEX Form Submissions" or any name you prefer
4. Add the following headers in row 1:
   - A1: Timestamp
   - B1: Name
   - C1: Email
   - D1: Phone
   - E1: Company
   - F1: Message
   - G1: Created At

## Step 2: Enable Google Sheets API
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click on it and press "Enable"

## Step 3: Create API Key
1. In Google Cloud Console, go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the API key
4. (Optional) Restrict the API key to Google Sheets API only

## Step 4: Get Sheet ID
1. Open your Google Sheet
2. The Sheet ID is in the URL: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`
3. Copy the SHEET_ID part

## Step 5: Environment Variables
Add these environment variables to your `.env.local` file:

```env
# Google Sheets Configuration
GOOGLE_SHEET_ID=your_sheet_id_here
GOOGLE_SHEET_NAME=GITEX Form Submissions
GOOGLE_SHEETS_API_KEY=your_api_key_here
```

## Step 6: Test the Integration
1. Start your development server
2. Go to `/gitex` page
3. Fill out and submit the form
4. Check your Google Sheet for the new entry

## Troubleshooting
- Make sure the Google Sheets API is enabled
- Verify the API key has proper permissions
- Check that the sheet name matches exactly (case-sensitive)
- Ensure the sheet has the correct headers in row 1

## Security Notes
- The API key should be restricted to Google Sheets API only
- Consider using a service account for production
- The sheet should be shared with the service account email if using service account authentication
