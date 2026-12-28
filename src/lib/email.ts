import nodemailer from 'nodemailer';
import { bundles } from '@/content';
import { emails as ar } from '@/content/ar/emails';
import { company, officesFor } from '@/content/company';
import { emails as en, type Emails } from '@/content/en/emails';
import { localePath, versions, type Locale } from '@/i18n/config';
import { count, fill } from '@/i18n/text';

/** Texts of the emails to visitors, in the language of the version they wrote from. */
export const emailTexts: Record<Locale, Emails> = { en, in: en, ar };

/** Tells the company which version of the site a message came from. */
export const websiteName: Record<Locale, string> = { en: 'Main English site', in: 'India site', ar: 'Arabic site' };

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

interface CareerApplicationData {
  applicant_name: string;
  applicant_email: string;
  applicant_phone?: string;
  cover_letter?: string;
  resume_url?: string;
  portfolio_url?: string;
  linkedin_url?: string;
  experience_years?: number;
  current_position?: string;
  current_company?: string;
  expected_salary?: string;
  availability_date?: string;
  career_title: string;
  career_location: string;
  career_department?: string;
  career_employment_type: string;
  career_experience_level: string;
}

/** Form values are written by visitors, so escape them before they go into HTML emails. */
const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const escapeContact = (data: ContactFormData): ContactFormData => ({
  name: escapeHtml(data.name),
  email: escapeHtml(data.email),
  phone: data.phone ? escapeHtml(data.phone) : undefined,
  message: escapeHtml(data.message).replace(/\n/g, '<br>'),
});

const escapeApplication = (data: CareerApplicationData): CareerApplicationData =>
  Object.fromEntries(Object.entries(data).map(([key, value]) => [key, typeof value === 'string' ? escapeHtml(value) : value])) as unknown as CareerApplicationData;

/** Subjects are one line, so nothing typed into a form can add extra email headers. */
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').slice(0, 150);

/** A plain text from src/content, ready for HTML. The values must be escaped already. */
const say = (text: string, values: Record<string, string> = {}) => fill(escapeHtml(text), values);

/** Email addresses, phone numbers and web addresses read left to right in every language. */
const ltr = (locale: Locale, value: string) => (versions[locale].dir === 'rtl' ? `<span dir="ltr">${value}</span>` : value);

const row = (label: string, value?: string) => (value ? `<div class="detail-row"><span class="detail-label">${escapeHtml(label)}:</span> ${value}</div>` : '');

class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    const config: EmailConfig = {
      host: process.env.SMTP_HOST || 'smtp.resend.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // Use STARTTLS for port 587
      auth: {
        user: process.env.SMTP_USER || 'resend',
        pass: process.env.SMTP_PASS || '',
      },
    };

    this.transporter = nodemailer.createTransport(config);
  }

  async sendCustomerConfirmation(data: ContactFormData, locale: Locale): Promise<boolean> {
    try {
      const mailOptions = {
        from: {
          name: 'Virtual Xcellence',
          address: process.env.FROM_EMAIL || 'noreply@virtualxcellence.com',
        },
        to: data.email,
        subject: emailTexts[locale].enquiry.subject,
        html: this.getCustomerEmailTemplate(escapeContact(data), locale),
      };

      console.log('Sending customer email to:', data.email);
      console.log('From address:', mailOptions.from.address);
      
      const result = await this.transporter.sendMail(mailOptions);
      console.log('Customer email sent successfully:', result.messageId);
      return true;
    } catch (error) {
      console.error('Error sending customer email:', error);
      console.error('Error details:', {
        code: (error as Error & { code?: string })?.code,
        command: (error as Error & { command?: string })?.command,
        response: (error as Error & { response?: string })?.response,
        responseCode: (error as Error & { responseCode?: number })?.responseCode
      });
      return false;
    }
  }

  async sendAdminNotification(data: ContactFormData): Promise<boolean> {
    try {
      const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER || '';
      
      const mailOptions = {
        from: {
          name: 'Virtual Xcellence Contact Form',
          address: process.env.FROM_EMAIL || 'noreply@virtualxcellence.com',
        },
        to: adminEmail,
        subject: oneLine(`New Contact Form Submission from ${data.name}`),
        html: this.getAdminEmailTemplate(escapeContact(data)),
      };

      console.log('Sending admin email to:', adminEmail);
      console.log('From address:', mailOptions.from.address);
      
      const result = await this.transporter.sendMail(mailOptions);
      console.log('Admin email sent successfully:', result.messageId);
      return true;
    } catch (error) {
      console.error('Error sending admin email:', error);
      console.error('Error details:', {
        code: (error as Error & { code?: string })?.code,
        command: (error as Error & { command?: string })?.command,
        response: (error as Error & { response?: string })?.response,
        responseCode: (error as Error & { responseCode?: number })?.responseCode
      });
      return false;
    }
  }

  async sendCareerApplicationConfirmation(data: CareerApplicationData, locale: Locale): Promise<boolean> {
    try {
      const mailOptions = {
        from: {
          name: 'Virtual Xcellence',
          address: process.env.FROM_EMAIL || 'noreply@virtualxcellence.com',
        },
        to: data.applicant_email,
        subject: oneLine(fill(emailTexts[locale].application.subject, { position: data.career_title })),
        html: this.getCareerApplicationEmailTemplate(escapeApplication(data), locale),
      };

      console.log('Sending career application confirmation to:', data.applicant_email);
      console.log('From address:', mailOptions.from.address);
      
      const result = await this.transporter.sendMail(mailOptions);
      console.log('Career application confirmation sent successfully:', result.messageId);
      return true;
    } catch (error) {
      console.error('Error sending career application confirmation:', error);
      console.error('Error details:', {
        code: (error as Error & { code?: string })?.code,
        command: (error as Error & { command?: string })?.command,
        response: (error as Error & { response?: string })?.response,
        responseCode: (error as Error & { responseCode?: number })?.responseCode
      });
      return false;
    }
  }

  async sendCareerApplicationAdminNotification(data: CareerApplicationData, locale: Locale): Promise<boolean> {
    try {
      const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER || '';
      
      const mailOptions = {
        from: {
          name: 'Virtual Xcellence Career Portal',
          address: process.env.FROM_EMAIL || 'noreply@virtualxcellence.com',
        },
        to: adminEmail,
        subject: oneLine(`New Job Application - ${data.career_title}`),
        html: this.getCareerApplicationAdminEmailTemplate(escapeApplication(data), locale),
      };

      console.log('Sending career application admin notification to:', adminEmail);
      console.log('From address:', mailOptions.from.address);
      
      const result = await this.transporter.sendMail(mailOptions);
      console.log('Career application admin notification sent successfully:', result.messageId);
      return true;
    } catch (error) {
      console.error('Error sending career application admin notification:', error);
      console.error('Error details:', {
        code: (error as Error & { code?: string })?.code,
        command: (error as Error & { command?: string })?.command,
        response: (error as Error & { response?: string })?.response,
        responseCode: (error as Error & { responseCode?: number })?.responseCode
      });
      return false;
    }
  }

  /** Every email to a visitor has this frame. `before` and `after` go around the box with what they filled in. */
  private getVisitorEmail(locale: Locale, mail: { title: string; heading: string; details: string; team: string }, parts: { before: string; rows: string; after?: string }): string {
    const t = emailTexts[locale], { lang, dir, prefix } = versions[locale];
    // Written out, because many mail programs don't know "start" and "end".
    const [start, end] = dir === 'rtl' ? ['right', 'left'] : ['left', 'right'];
    const page = (path: string) => company.url + localePath(locale, path);
    const phones = officesFor(locale).map((o) => (o.phone ? `<div class="contact-item">📞 ${escapeHtml(bundles[locale].offices[o.id].country)}: ${ltr(locale, o.phone.label)}</div>` : '')).join('');
    return `
      <!DOCTYPE html>
      <html lang="${lang}" dir="${dir}">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${escapeHtml(mail.title)}</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background: white;
            border-radius: 15px;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            text-align: ${start};
          }
          .logo {
            margin-bottom: 20px;
          }
          .logo img {
            height: 60px;
            border-radius: 8px;
          }
          .main-heading {
            font-size: 24px;
            font-weight: bold;
            color: #1f2937;
            margin-bottom: 20px;
          }
          .content-text {
            font-size: 16px;
            color: #4b5563;
            margin-bottom: 30px;
            line-height: 1.6;
          }
          .details-box, .contact-section {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
          }
          .detail-row {
            margin-bottom: 10px;
            font-size: 14px;
          }
          .detail-label {
            font-weight: 600;
            color: #374151;
          }
          .contact-item {
            margin: 8px 0;
            font-size: 14px;
            color: #4b5563;
          }
          .social-links {
            margin: 20px 0;
          }
          .social-links a, .footer-links a {
            display: inline-block;
            margin-${end}: 20px;
            color: #6b7280;
            text-decoration: underline;
          }
          .social-links a {
            font-size: 14px;
          }
          .footer-links {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            font-size: 12px;
            color: #6b7280;
          }
        </style>
      </head>
      <body>
        <div class="container" dir="${dir}">
          <div class="logo">
            <img src="${company.url}/assets/imgs/logo/VX-Logo.png" alt="${escapeHtml(t.logo)}" />
          </div>
          
          <h1 class="main-heading">${escapeHtml(mail.heading)}</h1>
          
          <div class="content-text">${parts.before}</div>
          
          <div class="details-box">
            <h3 style="margin-top: 0; color: #1f2937; font-size: 16px;">${escapeHtml(mail.details)}</h3>
            ${parts.rows}
          </div>
          
          ${parts.after ? `<div class="content-text">${parts.after}</div>` : ''}
          
          <div class="contact-section">
            <h3 style="color: #1f2937; margin-bottom: 15px; font-size: 16px;">${escapeHtml(t.contact.title)}</h3>
            <div class="contact-item">📧 ${escapeHtml(t.contact.email)}: ${ltr(locale, company.email)}</div>
            <div class="contact-item">📧 ${escapeHtml(t.contact.support)}: ${ltr(locale, company.supportEmail)}</div>
            ${phones}
            <div class="contact-item">🌐 ${escapeHtml(t.contact.website)}: ${ltr(locale, `virtualxcellence.com${prefix}`)}</div>
          </div>
          
          <div class="social-links">
            <p style="margin-bottom: 10px; font-size: 14px; color: #6b7280;">${escapeHtml(t.follow)}</p>
            <a href="${company.social.linkedin}" target="_blank">LinkedIn</a>
            <a href="${company.social.x}" target="_blank">Twitter</a>
            <a href="${company.social.facebook}" target="_blank">Facebook</a>
          </div>
          
          <div class="footer-links">
            <a href="${page('/privacy-policy')}">${escapeHtml(t.privacy)}</a>
            <a href="${page('/terms-conditions')}">${escapeHtml(t.terms)}</a>
            <br><br>
            <p style="margin: 10px 0; font-size: 12px;">
              ${escapeHtml(t.regards)}<br><strong>${escapeHtml(mail.team)}</strong><br>
              <em>${escapeHtml(t.automatic)}</em>
            </p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private getCustomerEmailTemplate(data: ContactFormData, locale: Locale): string {
    const t = emailTexts[locale], l = t.labels;
    return this.getVisitorEmail(locale, t.enquiry, {
      before: `${say(t.greeting, { name: data.name })}<br><br>${say(t.enquiry.text)}`,
      rows: [
        row(l.name, data.name),
        row(l.email, ltr(locale, data.email)),
        row(l.phone, data.phone && ltr(locale, data.phone)),
        row(l.message, `<br><div style="margin-top: 5px; font-style: ${versions[locale].dir === 'rtl' ? 'normal' : 'italic'}; color: #6b7280;">"${data.message}"</div>`),
      ].join(''),
    });
  }

  private getAdminEmailTemplate(data: ContactFormData): string {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission - Virtual Xcellence</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background: white;
            border-radius: 15px;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            text-align: left;
          }
          .logo {
            margin-bottom: 20px;
          }
          .logo img {
            height: 60px;
            border-radius: 8px;
          }
          .header {
            background: linear-gradient(135deg, #dc2626, #b91c1c);
            color: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
          }
          .main-heading {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          .alert {
            background: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
            color: #92400e;
            text-align: left;
          }
          .submission-details {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
          }
          .detail-row {
            margin-bottom: 10px;
            font-size: 14px;
          }
          .detail-label {
            font-weight: 600;
            color: #374151;
            display: inline-block;
            width: 80px;
          }
          .detail-value {
            color: #1f2937;
          }
          .message-content {
            background: white;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #dc2626;
            margin: 15px 0;
            font-style: italic;
            line-height: 1.7;
            text-align: left;
          }
          .action-required {
            background: #dbeafe;
            border: 1px solid #3b82f6;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
          }
          .action-required h3 {
            margin-top: 0;
            color: #1e40af;
            font-size: 16px;
          }
          .contact-section {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            text-align: left;
          }
          .contact-item {
            margin: 8px 0;
            font-size: 14px;
            color: #4b5563;
          }
          .social-links {
            margin: 20px 0;
          }
          .social-links a {
               display: inline-block;
    margin-right: 20px;
    color: #6b7280;
    text-decoration: underline;
    font-size: 14px;
          }
          .footer-links {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            font-size: 12px;
            color: #6b7280;
          }
         .footer-links a {
    color: #6b7280;
    text-decoration: underline;
    margin-right: 20px;
}
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">
            <img src="https://www.virtualxcellence.com/assets/imgs/logo/VX-Logo.png" alt="Virtual Xcellence Logo" />
          </div>
          
          <h1 class="main-heading">New Contact Form Submission</h1>
          
          <div class="submission-details">
            <h3 style="margin-top: 0; color: #1f2937; font-size: 16px;">Lead Information</h3>
            
            <div class="detail-row">
              <span class="detail-label">Name:</span>
              <span class="detail-value">${data.name}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Email:</span>
              <span class="detail-value">
                <a href="mailto:${data.email}" style="color: #dc2626; text-decoration: none;">
                  ${data.email}
                </a>
              </span>
            </div>
            
            ${data.phone ? `
            <div class="detail-row">
              <span class="detail-label">Phone:</span>
              <span class="detail-value">
                <a href="tel:${data.phone}" style="color: #dc2626; text-decoration: none;">
                  ${data.phone}
                </a>
              </span>
            </div>
            ` : ''}
            
            <div class="detail-row">
              <span class="detail-label">Source:</span>
              <span class="detail-value">Contact Form</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Time:</span>
              <span class="detail-value">${new Date().toLocaleString()}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Message:</span><br>
              <div style="margin-top: 5px; font-style: italic; color: #6b7280;">"${data.message}"</div>
            </div>
          </div>
          
          
          <div class="social-links">
            <p style="margin-bottom: 10px; font-size: 14px; color: #6b7280;">Follow us:</p>
            <a href="https://www.linkedin.com/company/virtualxcellence/" target="_blank">LinkedIn</a>
            <a href="https://twitter.com/vxinnovation" target="_blank">Twitter</a>
            <a href="https://www.facebook.com/vxcellence/" target="_blank">Facebook</a>
          </div>
          
          <div class="footer-links">
            <a href="https://www.virtualxcellence.com/privacy-policy">Privacy Policy</a>
            <a href="https://www.virtualxcellence.com/terms-conditions">Terms & Conditions</a>
            <br><br>
            <p style="margin: 10px 0; font-size: 12px;">
              This notification was automatically generated by the Virtual Xcellence contact form system.<br>
              <em>To manage leads, visit the admin dashboard at your earliest convenience.</em>
            </p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private getCareerApplicationEmailTemplate(data: CareerApplicationData, locale: Locale): string {
    const t = emailTexts[locale], l = t.labels, c = bundles[locale];
    return this.getVisitorEmail(locale, t.application, {
      before: `${say(t.greeting, { name: data.applicant_name })}<br><br>${say(t.application.text, { position: `<strong>${data.career_title}</strong>` })}`,
      rows: [
        row(l.position, data.career_title),
        row(l.location, data.career_location),
        row(l.department, data.career_department),
        row(l.employment, c.employment[data.career_employment_type] || data.career_employment_type),
        row(l.level, c.experience[data.career_experience_level] || data.career_experience_level),
        row(l.applicant, data.applicant_name),
        row(l.email, ltr(locale, data.applicant_email)),
        row(l.phone, data.applicant_phone && ltr(locale, data.applicant_phone)),
        row(l.experience, data.experience_years ? count(locale, t.years, data.experience_years) : undefined),
        row(l.currentPosition, data.current_position),
        row(l.currentCompany, data.current_company),
      ].join(''),
      after: say(t.application.next),
    });
  }

  private getCareerApplicationAdminEmailTemplate(data: CareerApplicationData, locale: Locale): string {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Job Application - Virtual Xcellence</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background: white;
            border-radius: 15px;
            padding: 40px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            text-align: left;
          }
          .logo {
            margin-bottom: 20px;
          }
          .logo img {
            height: 60px;
            border-radius: 8px;
          }
          .main-heading {
            font-size: 24px;
            font-weight: bold;
            color: #1f2937;
            margin-bottom: 20px;
          }
          .application-details {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
          }
          .detail-row {
            margin-bottom: 10px;
            font-size: 14px;
          }
          .detail-label {
            font-weight: 600;
            color: #374151;
            display: inline-block;
            width: 120px;
          }
          .detail-value {
            color: #1f2937;
          }
          .cover-letter {
            background: white;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #2563eb;
            margin: 15px 0;
            font-style: italic;
            line-height: 1.7;
          }
          .contact-section {
            background: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
          }
          .contact-item {
            margin: 8px 0;
            font-size: 14px;
            color: #4b5563;
          }
          .social-links {
            margin: 20px 0;
          }
          .social-links a {
            display: inline-block;
            margin-right: 20px;
            color: #6b7280;
            text-decoration: underline;
            font-size: 14px;
          }
          .footer-links {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            font-size: 12px;
            color: #6b7280;
          }
          .footer-links a {
            color: #6b7280;
            text-decoration: underline;
            margin-right: 20px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="logo">
            <img src="https://www.virtualxcellence.com/assets/imgs/logo/VX-Logo.png" alt="Virtual Xcellence Logo" />
          </div>
          
          <h1 class="main-heading">New Job Application</h1>
          
          <div class="application-details">
            <h3 style="margin-top: 0; color: #1f2937; font-size: 16px;">Application Information</h3>
            
            <div class="detail-row">
              <span class="detail-label">Position:</span>
              <span class="detail-value">${data.career_title}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Location:</span>
              <span class="detail-value">${data.career_location}</span>
            </div>
            
            ${data.career_department ? `
            <div class="detail-row">
              <span class="detail-label">Department:</span>
              <span class="detail-value">${data.career_department}</span>
            </div>
            ` : ''}
            
            <div class="detail-row">
              <span class="detail-label">Employment Type:</span>
              <span class="detail-value">${data.career_employment_type}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Experience Level:</span>
              <span class="detail-value">${data.career_experience_level}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Applicant:</span>
              <span class="detail-value">${data.applicant_name}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Email:</span>
              <span class="detail-value">
                <a href="mailto:${data.applicant_email}" style="color: #2563eb; text-decoration: none;">
                  ${data.applicant_email}
                </a>
              </span>
            </div>
            
            ${data.applicant_phone ? `
            <div class="detail-row">
              <span class="detail-label">Phone:</span>
              <span class="detail-value">
                <a href="tel:${data.applicant_phone}" style="color: #2563eb; text-decoration: none;">
                  ${data.applicant_phone}
                </a>
              </span>
            </div>
            ` : ''}
            
            ${data.experience_years ? `
            <div class="detail-row">
              <span class="detail-label">Experience:</span>
              <span class="detail-value">${data.experience_years} years</span>
            </div>
            ` : ''}
            
            ${data.current_position ? `
            <div class="detail-row">
              <span class="detail-label">Current Position:</span>
              <span class="detail-value">${data.current_position}</span>
            </div>
            ` : ''}
            
            ${data.current_company ? `
            <div class="detail-row">
              <span class="detail-label">Current Company:</span>
              <span class="detail-value">${data.current_company}</span>
            </div>
            ` : ''}
            
            ${data.expected_salary ? `
            <div class="detail-row">
              <span class="detail-label">Expected Salary:</span>
              <span class="detail-value">${data.expected_salary}</span>
            </div>
            ` : ''}
            
            ${data.availability_date ? `
            <div class="detail-row">
              <span class="detail-label">Availability:</span>
              <span class="detail-value">${data.availability_date}</span>
            </div>
            ` : ''}
            
            <div class="detail-row">
              <span class="detail-label">Website:</span>
              <span class="detail-value">${websiteName[locale]}</span>
            </div>
            
            <div class="detail-row">
              <span class="detail-label">Applied:</span>
              <span class="detail-value">${new Date().toLocaleString()}</span>
            </div>
          </div>
          
          ${data.cover_letter ? `
          <div class="cover-letter">
            <strong>Cover Letter:</strong><br><br>
            "${data.cover_letter}"
          </div>
          ` : ''}
          
          <div class="contact-section">
            <h3 style="color: #1f2937; margin-bottom: 15px; font-size: 16px;">Contact Information</h3>
            <div class="contact-item">📧 Email: info@virtualxcellence.com</div>
            <div class="contact-item">📧 Support: support@virtualxcellence.com</div>
            <div class="contact-item">📞 Canada: +1-905-823-7677</div>
            <div class="contact-item">📞 India: +91-8447100088</div>
            <div class="contact-item">🌐 Website: virtualxcellence.com</div>
          </div>
          
          <div class="social-links">
            <p style="margin-bottom: 10px; font-size: 14px; color: #6b7280;">Follow us:</p>
            <a href="https://www.linkedin.com/company/virtualxcellence/" target="_blank">LinkedIn</a>
            <a href="https://twitter.com/vxinnovation" target="_blank">Twitter</a>
            <a href="https://www.facebook.com/vxcellence/" target="_blank">Facebook</a>
          </div>
          
          <div class="footer-links">
            <a href="https://www.virtualxcellence.com/privacy-policy">Privacy Policy</a>
            <a href="https://www.virtualxcellence.com/terms-conditions">Terms & Conditions</a>
            <br><br>
            <p style="margin: 10px 0; font-size: 12px;">
              This notification was automatically generated by the Virtual Xcellence career portal.<br>
              <em>To manage applications, visit the admin dashboard at your earliest convenience.</em>
            </p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

export const emailService = new EmailService();
export default EmailService;
