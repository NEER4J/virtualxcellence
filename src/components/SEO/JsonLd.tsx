import type { Schema } from "@/lib/schema";

/** Prints structured data. "<" is escaped so text can never close the script tag. */
const JsonLd = ({ data }: { data: Schema | Schema[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export default JsonLd;
