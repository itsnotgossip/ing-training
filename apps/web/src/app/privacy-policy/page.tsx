import { MarkdownPage } from "@/components/MarkdownPage";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

const page = () => getPage("privacy-policy");
export const metadata = pageMetadata(page(), "/privacy-policy/");

export default function PrivacyPolicy() {
  return <MarkdownPage page={page()} />;
}
