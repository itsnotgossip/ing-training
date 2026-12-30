import { HelpPage, helpMetadata } from "@/components/HelpPage";

// itsnotgossip.org/help/: the short address printed on salon stickers.
export const metadata = helpMetadata("/help/");

export default function Help() {
  return <HelpPage />;
}
