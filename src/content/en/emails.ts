import type { Counted } from "./ui";

/** Emails sent to visitors. Emails to the company are always in English and are written in src/lib/email.ts. India uses these texts too. */
export const emails = {
  /** Confirms a message from the contact form. */
  enquiry: {
    subject: "Thank you for contacting Virtual Xcellence",
    title: "Thank You - Virtual Xcellence",
    heading: "Thank you for contacting us! 😊",
    text: "We've received your message and truly appreciate your interest in our services. Our team will review your inquiry and get back to you within 24 hours.",
    details: "Your Message Details:",
    team: "The Virtual Xcellence Team",
  },
  /** Confirms a job application. */
  application: {
    subject: "Application Received - {position} at Virtual Xcellence",
    title: "Application Received - Virtual Xcellence",
    heading: "Application Received! 🎉",
    text: "Thank you for your interest in joining the Virtual Xcellence team! We've successfully received your application for the {position} position.",
    details: "Application Details:",
    next: "Our HR team will review your application and get back to you within 5-7 business days. We're excited about the possibility of you joining our team!",
    team: "The Virtual Xcellence HR Team",
  },
  greeting: "Dear {name},",
  /** In front of what the visitor filled in. */
  labels: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    organization: "Organization",
    country: "Country",
    topic: "Topic",
    timeline: "Timeline",
    position: "Position",
    location: "Location",
    department: "Department",
    employment: "Employment Type",
    level: "Experience Level",
    applicant: "Applicant",
    experience: "Experience",
    currentPosition: "Current Position",
    currentCompany: "Current Company",
  },
  years: { one: "{n} year", two: "{n} years", few: "{n} years", many: "{n} years", other: "{n} years" } as Counted,
  contact: { title: "Contact Information", email: "Email", support: "Support", website: "Website" },
  follow: "Follow us:",
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
  regards: "Best regards,",
  automatic: "This is an automated message. Please do not reply to this email.",
  logo: "Virtual Xcellence Logo",
};

export type Emails = typeof emails;
