import { content } from "@/i18n/server";
import AskBox from "./AskBox";

/** The question box with the sample documents of this version. Server components only. */
const AskDemo = () => <AskBox library={content().pages.lab.library} />;

export default AskDemo;
