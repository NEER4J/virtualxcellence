# GITEX Form Environment Variables Setup

## Step 1: Convert JSON to Base64

Take your service account JSON file and convert it to base64:

### On Windows (PowerShell):
```powershell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((Get-Content "C:\Users\snira\Downloads\gitex-474918-e80b4f8ef780.json" -Raw)))
```

### On Mac/Linux:
```bash
base64 -i /path/to/gitex-474918-e80b4f8ef780.json
```

## Step 2: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. **Keep the default name "Sheet1"** (don't rename it)
4. Add these headers in row 1:
   - A1: Timestamp
   - B1: Name
   - C1: Email
   - D1: Phone
   - E1: Company
   - F1: Message
   - G1: Created At

## Step 3: Get Sheet ID

1. The Sheet ID is in the URL: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`
2. Copy the SHEET_ID part

## Step 4: Share Sheet with Service Account

1. In your Google Sheet, click "Share" (top right)
2. Add this email: `gitex-form-service@gitex-474918.iam.gserviceaccount.com`
3. Give it "Editor" permissions
4. Click "Send"

## Step 5: Add Environment Variables

Add these to your `.env.local` file:

```env
# Google Sheets Configuration
GOOGLE_SHEET_ID=your_sheet_id_here
GOOGLE_SHEET_NAME=Sheet1
GOOGLE_SERVICE_ACCOUNT_JSON=eyJ0eXBlIjoic2VydmljZV9hY2NvdW50Iiwi...

# Site URL (for email notifications)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Go to `/gitex`
3. Fill out and submit the form
4. Check your Google Sheet for the new entry
5. Check your Supabase database for the entry

## Troubleshooting

### If Google Sheets doesn't work:
- Check that the service account email has access to the sheet
- Verify the Sheet ID is correct
- Check the server logs for any errors
- The form will still work and save to the database

### If you get permission errors:
- Make sure the service account email is added to the sheet with Editor permissions
- Check that the Google Sheets API is enabled in your Google Cloud project
