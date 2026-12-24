import { Section } from "@/components/site/ui";

interface Props { title: string; description?: string; solutions: { title: string; items: string[] }[] }

const OurSolutions = ({ title, description, solutions }: Props) => (
  <Section tone="tint" title={title} intro={description}>
    <ul className="vx-offers">
      {solutions.map((s) => (
        <li key={s.title}><h3>{s.title}</h3><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></li>
      ))}
    </ul>
  </Section>
);

export default OurSolutions;
