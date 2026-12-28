"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "./client";
import { localePath, versions, type Locale } from "./config";

type Props = Omit<ComponentProps<typeof NextLink>, "href" | "locale"> & { href: string; /** Only for links to another version. */ to?: Locale };

/** Use this for every link to a page. Write the plain address (/about): it stays inside the visitor's version. */
const Link = ({ href, to, ...rest }: Props) => {
  const here = useLocale();
  return <NextLink href={localePath(to ?? here, href)} {...(to && to !== here ? { hrefLang: versions[to].lang } : {})} {...rest} />;
};

export default Link;
