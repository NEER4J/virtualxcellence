import React from "react";
import { PageHero } from "@/components/site/ui";

interface BreadcrumbProps {
  title: string;
  subTitle?: string;
  pageName?: string;
  subtitle?: string;
  subtext?: string;
  trail?: { label: string; href: string }[];
  image?: string;
}

/** Page heading used by the service, industry, careers and legal pages. */
const Breadcrumb: React.FC<BreadcrumbProps> = ({ title, subTitle, subtext, trail, image }) => (
  <PageHero title={title} lead={subtext?.trim() || (subTitle !== "Virtual Xcellence" ? subTitle : undefined)} trail={trail} image={image} />
);

export default Breadcrumb;
