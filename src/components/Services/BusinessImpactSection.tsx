import { Section } from "@/components/site/ui";

interface Props {
  impactData?: { title: string; description: string; description2?: string };
}

const BusinessImpactSection = ({ impactData }: Props) =>
  impactData ? (
    <Section>
      <div className="vx-aside">
        <h2>{impactData.title}</h2>
        <div><p className="vx-big">{impactData.description}</p>{impactData.description2 && <p>{impactData.description2}</p>}</div>
      </div>
    </Section>
  ) : null;

export default BusinessImpactSection;
