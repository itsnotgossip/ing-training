import { MarkdownPage } from "@/components/MarkdownPage";
import { WallSection } from "@/components/Sections";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

const page = () => getPage("wall-of-solidarity");
export const metadata = pageMetadata(page(), "/wall-of-solidarity/");

export default function WallOfSolidarity() {
  return <MarkdownPage page={page()} after={<WallSection standalone />} />;
}
