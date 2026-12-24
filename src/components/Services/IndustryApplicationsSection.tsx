import BusinessImpactSection from "./BusinessImpactSection";

interface Props {
  applicationsData?: { title: string; description: string; description2?: string };
}

const IndustryApplicationsSection = ({ applicationsData }: Props) => <BusinessImpactSection impactData={applicationsData} />;

export default IndustryApplicationsSection;
