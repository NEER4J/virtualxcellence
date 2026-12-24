import KeyChallenges from "./KeyChallenges";

interface Props { title: string; impacts: { text: string }[]; imageSrc?: string; imageAlt?: string }

const ImpactWeDeliver = ({ title, impacts }: Props) => <KeyChallenges title={title} challenges={impacts} />;

export default ImpactWeDeliver;
