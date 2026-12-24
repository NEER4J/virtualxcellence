import { DefinitionGrid, Section, TextLink } from "@/components/site/ui";

const controls = [
  { title: "Data protection", text: "Encryption in transit and at rest, and no more personal data than the task needs." },
  { title: "Access control", text: "Role-based permissions applied before any search or action, with multi-factor sign-in." },
  { title: "Human approval", text: "Limits on what the system may do alone, set outside the model." },
  { title: "Testing", text: "Accuracy, bias and misuse tests on your own examples before launch and after every change." },
  { title: "Compliance support", text: "Controls mapped to the frameworks you follow. Certification comes from an independent assessor." },
  { title: "Monitoring", text: "Quality, cost and incident tracking, with a record of what was asked and what was done." },
];

const AISecuritySection = () => (
  <Section tone="tint" title="Security and governance" intro={<>Built in from the first release. See the <TextLink href="/lab#architectures">reference architectures in our Innovation Lab</TextLink>.</>}>
    <DefinitionGrid items={controls} />
  </Section>
);

export default AISecuritySection;
