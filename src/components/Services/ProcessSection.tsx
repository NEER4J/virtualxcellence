import { Section } from "@/components/site/ui";

interface Props {
  processData?: { title: string; text: string }[];
  sectionTitle?: string;
  sectionSubtitle?: string;
}

const ServiceProcessSection = ({ processData, sectionTitle = "Our approach", sectionSubtitle }: Props) =>
  processData ? (
    <Section title={sectionTitle} intro={sectionSubtitle}>
      <ol className="vx-stages">
        {processData.map((p) => (
          <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
        ))}
      </ol>
    </Section>
  ) : null;

export default ServiceProcessSection;
