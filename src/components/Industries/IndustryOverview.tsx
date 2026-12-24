import BusinessImpactSection from "@/components/Services/BusinessImpactSection";

interface Props { title: string; description: string; imageSrc?: string; imageAlt?: string }

const IndustryOverview = ({ title, description }: Props) => <BusinessImpactSection impactData={{ title, description }} />;

export default IndustryOverview;
