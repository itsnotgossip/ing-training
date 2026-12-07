import { Button } from "@/components/Button";
import { PageBanner } from "@/components/Sections";

export default function NotFound() {
  return (
    <PageBanner eyebrow="Page not found" title="Sorry, we can't find that page" introHtml="<p>It may have moved when we updated our website. Try one of these instead.</p>">
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" variant="purple">Home</Button>
        <Button href="/get-support/" variant="white">Get support</Button>
        <Button href="/blog/" variant="white">News</Button>
      </div>
    </PageBanner>
  );
}
