import BusinessImpactSection from "./BusinessImpactSection";

interface Props {
  whyWorkWithUsData?: { title: string; description: string; description2?: string };
}

const WhyWorkWithUsSection = ({ whyWorkWithUsData }: Props) => <BusinessImpactSection impactData={whyWorkWithUsData} />;

export default WhyWorkWithUsSection;
