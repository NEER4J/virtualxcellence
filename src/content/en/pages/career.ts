export const career = {
  /** For search results, when the post has no description of its own. */
  description: "Apply for the {title} role at Virtual Xcellence. See what you would work on, what we look for and how to apply.",
  about: "About the role",
  responsibilities: "What you will do",
  requirements: "What we look for",
  skills: "Skills",
  benefits: "Benefits",
  apply: "Apply for this role",
  fields: {
    name: "Full name",
    email: "Email",
    phone: "Phone",
    years: "Years of experience",
    position: "Current position",
    company: "Current company",
    cv: "Link to your CV",
    portfolio: "Portfolio link",
    linkedin: "LinkedIn profile",
    why: "Why this role?",
  },
  send: "Send application",
  sent: "Application sent. We will reply by email.",
  failed: "Your application was not sent. Please try again.",
};

export type CareerText = typeof career;
