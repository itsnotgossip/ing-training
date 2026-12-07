import { Button } from "@/components/Button";
import { PageBanner } from "@/components/Sections";

export default function NotFound() {
  return (
    <PageBanner eyebrow="Page not found" title="Sorry, we can't find that page" introHtml="<p><strong>The page you’re looking for may have moved when we updated our website.</strong></p><p>Try one of the links below instead. If you need help now, the National Domestic Abuse Helpline is free and open 24 hours a day.</p>">
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" variant="purple">Home</Button>
        <Button href="/get-support/" variant="white">Get support</Button>
        <Button href="/blog/" variant="white">News</Button>
      </div>
    </PageBanner>
  );
}
