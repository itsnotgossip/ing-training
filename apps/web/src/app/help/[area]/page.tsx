import { notFound } from "next/navigation";
import { HelpPage, helpMetadata } from "@/components/HelpPage";
import { getHelpPage } from "@/lib/content";

// /help/<area>/, such as /help/wirral/: where an area's sticker QR code goes.
// The areas are local_areas in content/pages/help.md.
export const dynamicParams = false;
export function generateStaticParams() {
  return getHelpPage().localAreas.map((area) => ({ area }));
}

type Props = { params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props) {
  const { area } = await params;
  return helpMetadata(`/help/${area}/`);
}

export default async function HelpArea({ params }: Props) {
  const { area } = await params;
  if (!getHelpPage().localAreas.includes(area)) notFound();
  return <HelpPage area={area} />;
}
