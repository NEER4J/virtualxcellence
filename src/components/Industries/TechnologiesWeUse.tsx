import ServiceToolsSection from "@/components/Services/ToolsSection";

interface Props { title: string; technologies: { title: string; technologies: { name: string; icon: string }[] }[] }

const TechnologiesWeUse = ({ title, technologies }: Props) => (
  <ServiceToolsSection sectionTitle={title} toolsData={technologies.map((t) => ({ title: t.title, tools: t.technologies }))} />
);

export default TechnologiesWeUse;
