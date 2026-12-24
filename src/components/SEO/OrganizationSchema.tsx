import { organization } from "@/lib/schema";
import JsonLd from "./JsonLd";

const OrganizationSchema = () => <JsonLd data={organization()} />;

export default OrganizationSchema;
