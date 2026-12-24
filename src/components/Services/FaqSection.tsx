import { Section } from "@/components/site/ui";

interface Props {
  faqData?: { question: string; answer: string }[];
  type?: number;
  sectionTitle?: string;
}

const ServiceFaqSection = ({ faqData, sectionTitle = "Common questions" }: Props) =>
  faqData ? (
    <Section>
      <div className="vx-aside">
        <h2>{sectionTitle}</h2>
        <div className="vx-faq">
          {faqData.map((f, i) => (
            <details key={f.question} open={i === 0}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  ) : null;

export default ServiceFaqSection;
