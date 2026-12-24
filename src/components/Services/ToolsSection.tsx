import { Section } from "@/components/site/ui";

interface Props {
  toolsData?: { title: string; tools: { name: string; icon: string }[] }[];
  sectionTitle?: string;
}

const ServiceToolsSection = ({ toolsData, sectionTitle = "Tools and technologies" }: Props) =>
  toolsData ? (
    <Section tone="tint" title={sectionTitle}>
      <dl className="vx-tools">
        {toolsData.map((c) => (
          <div key={c.title}>
            <dt>{c.title}</dt>
            <dd>
              {c.tools.map((t) => (
                <span key={t.name}>{t.name}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  ) : null;

export default ServiceToolsSection;
