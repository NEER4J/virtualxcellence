import type { Metadata } from "next";
import LegalPage from "@/components/site/LegalPage";
import { openPage } from "@/i18n/server";
import { pageMeta } from "@/lib/page-meta";

/** Rebuilt at most every five minutes, so changes in the admin panel appear without a new release. */
export const revalidate = 300;

interface Props { params: Promise<{ locale: string }> }

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => { await openPage(params); return pageMeta("/refund-policy"); };

const RefundPolicyPage = async ({ params }: Props) => {
  const { c } = await openPage(params);
  return <LegalPage path="/refund-policy" text={c.pages.legal.refund} />;
};

export default RefundPolicyPage;
