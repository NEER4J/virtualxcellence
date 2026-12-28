import type { ReactNode } from "react";
import Link from "@/i18n/Link";
import { ArrowIcon } from "./Icons";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "glass" | "soft";

export const Button = ({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: ButtonVariant }) => (
  <Link href={href} className={`vx-btn vx-btn--${variant}`}>
    {children}
    <span className="vx-btn__icon"><ArrowIcon /></span>
  </Link>
);
