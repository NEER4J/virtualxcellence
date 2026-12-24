import { CheckList, Section } from "@/components/site/ui";

interface ChallengeProps {
  challengeData?: { title: string; description: string; challenges: string[] };
}

const ServiceChallengeSection = ({ challengeData }: ChallengeProps) =>
  challengeData ? (
    <Section>
      <div className="vx-aside">
        <div><h2>{challengeData.title}</h2><p>{challengeData.description}</p></div>
        <CheckList items={challengeData.challenges} />
      </div>
    </Section>
  ) : null;

export default ServiceChallengeSection;

interface ServiceProps {
  serviceData?: { sectionTitle: string; services: { id: number; title: string; description: string; items: string[] }[] };
}

export const ServiceSection = ({ serviceData }: ServiceProps) =>
  serviceData ? (
    <Section tone="tint" title={serviceData.sectionTitle}>
      <ul className="vx-offers">
        {serviceData.services.map((s) => (
          <li key={s.id}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </li>
        ))}
      </ul>
    </Section>
  ) : null;

export { default as BusinessImpactSection } from "./BusinessImpactSection";
export { default as IndustryApplicationsSection } from "./IndustryApplicationsSection";
export { default as WhyWorkWithUsSection } from "./WhyWorkWithUsSection";
