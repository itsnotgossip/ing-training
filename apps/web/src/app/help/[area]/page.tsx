import { notFound } from "next/navigation";
import { HelpFinder } from "@/components/HelpFinder";
import { getHelpPage, getSupportServices } from "@/lib/content";
import { helpMetadata } from "@/lib/meta";

// /help/<area>/, such as /help/wirral/: where an area's sticker QR code goes.
// The same page as /help/, with that area already chosen.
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
  const page = getHelpPage();
  if (!page.localAreas.includes(area)) notFound();
  return <HelpFinder page={page} services={getSupportServices().services} startArea={area} />;
}
