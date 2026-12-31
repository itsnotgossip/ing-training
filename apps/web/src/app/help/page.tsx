import { HelpFinder } from "@/components/HelpFinder";
import { getHelpPage, getSupportServices } from "@/lib/content";
import { helpMetadata } from "@/lib/meta";

// itsnotgossip.org/help/: the short address printed on salon stickers.
export const metadata = helpMetadata("/help/");

export default function Help() {
  return <HelpFinder page={getHelpPage()} services={getSupportServices().services} />;
}
