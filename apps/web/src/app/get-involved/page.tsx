import { MarkdownPage } from "@/components/MarkdownPage";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

const page = () => getPage("get-involved");
export const metadata = pageMetadata(page(), "/get-involved/");

export default function GetInvolved() {
  return <MarkdownPage page={page()} />;
}
