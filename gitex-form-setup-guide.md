# GITEX Form Setup Guide

## Overview
This guide will help you set up the GITEX event form with database storage and Google Sheets integration.

## What's Created

### 1. GITEX Event Page
- **URL**: `/gitex`
- **File**: `src/app/gitex/page.tsx`
- Clean, modern design with simple heading
- Mobile-responsive form

### 2. Form Component
- **File**: `src/components/Gitex/GitexForm.tsx`
- Uses the same design as contact form
- Clean, modern, minimal, and flat design
- Fields: Name*, Email*, Phone, Company, Message*

### 3. Database Setup
- **File**: `gitex-form-setup.sql`
- Creates `gitex_form_submissions` table in Supabase
- Includes RLS policies for security
- Auto-updating timestamps

### 4. API Endpoints
- **Form Submission**: `/api/gitex-form`
- **Google Sheets**: `/api/gitex-sheets`
- Handles database storage and Google Sheets integration

### 5. Admin Dashboard
- **URL**: `/admin/gitex`
- **File**: `src/app/admin/gitex/page.tsx`
- View all form submissions
- Statistics and filtering

## Setup Instructions

### Step 1: Database Setup
1. Run the SQL script in your Supabase dashboard:
   ```sql
   -- Copy and paste the contents of gitex-form-setup.sql
   ```

### Step 2: Google Sheets Setup
1. Follow the instructions in `gitex-google-sheets-setup.md`
2. Create a Google Sheet with headers:
   - Timestamp, Name, Email, Phone, Company, Message, Created At
3. Get your Google Sheet ID and API key
4. Add environment variables to `.env.local`:
   ```env
   GOOGLE_SHEET_ID=your_sheet_id_here
   GOOGLE_SHEET_NAME=GITEX Form Submissions
   GOOGLE_SHEETS_API_KEY=your_api_key_here
   ```

### Step 3: Test the Form
1. Start your development server: `npm run dev`
2. Navigate to `/gitex`
3. Fill out and submit the form
4. Check your Supabase database and Google Sheet for the entry

### Step 4: QR Code Integration
1. Generate a QR code pointing to: `https://yourdomain.com/gitex`
2. Print and display at your GITEX booth
3. Visitors can scan and fill out the form directly

## Features

### Form Features
- ✅ Clean, modern design matching contact form
- ✅ Mobile-responsive
- ✅ Form validation
- ✅ Success/error messages
- ✅ Required field indicators

### Data Storage
- ✅ Supabase database storage
- ✅ Google Sheets integration
- ✅ Email notifications
- ✅ Admin dashboard for viewing submissions

### Security
- ✅ Row Level Security (RLS) enabled
- ✅ Input validation
- ✅ Error handling
- ✅ Rate limiting (via Supabase)

## Admin Access
- View all submissions at `/admin/gitex`
- Statistics dashboard
- Export capabilities (can be added)
- Real-time updates

## Customization
- Modify form fields in `src/components/Gitex/GitexForm.tsx`
- Update styling in the same file
- Change database schema in `gitex-form-setup.sql`
- Modify Google Sheets structure in `src/app/api/gitex-sheets/route.ts`

## Troubleshooting

### Common Issues
1. **Form not submitting**: Check API routes and database connection
2. **Google Sheets not updating**: Verify API key and sheet permissions
3. **Styling issues**: Check CSS in the component file
4. **Database errors**: Verify Supabase connection and RLS policies

### Debug Steps
1. Check browser console for errors
2. Check server logs for API errors
3. Verify environment variables
4. Test database connection
5. Test Google Sheets API

## Production Deployment
1. Ensure all environment variables are set
2. Test the form thoroughly
3. Set up monitoring for form submissions
4. Configure backup for Google Sheets data
5. Set up email notifications for new submissions

## Support
- Check Supabase logs for database issues
- Check Google Cloud Console for API issues
- Monitor server logs for application errors
- Test form submission flow end-to-end
