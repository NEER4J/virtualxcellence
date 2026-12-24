import { CheckList, Section } from "@/components/site/ui";

interface Props { title: string; challenges: { text: string }[]; imageSrc?: string; imageAlt?: string }

const KeyChallenges = ({ title, challenges }: Props) => (
  <Section>
    <div className="vx-aside"><h2>{title}</h2><CheckList items={challenges.map((c) => c.text)} /></div>
  </Section>
);

export default KeyChallenges;
