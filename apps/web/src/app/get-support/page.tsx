import { Button, Eyebrow } from "@/components/Button";
import { PathwayTabs } from "@/components/PathwayTabs";
import { Container, PageBanner } from "@/components/Sections";
import { openGraph } from "@/lib/meta";

export const metadata = {
  title: "Get Support",
  description: "Whether you're looking for support, worried about someone, or work in a salon, we can help you find what you need.",
  alternates: { canonical: "/get-support/" },
  openGraph: openGraph({ url: "/get-support/" }),
};

export default function GetSupport() {
  return (
    <>
      <PageBanner
        eyebrow="You're in the right place"
        title="Get Support"
        image="/images/content/banner-get-support.jpg"
        introHtml="<p><strong>Whether you’re looking for support, worried about someone, or work in a salon, we can help you find what you need.</strong></p><p>Not sure if what you’re experiencing counts as abuse? You don’t have to be certain. If something feels wrong, you’re in the right place.</p>"
      />
      <section className="px-6 py-24">
        <Container>
          <div className="mx-auto mb-9 max-w-[640px] text-center">
            <Eyebrow>We can help</Eyebrow>
            <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] text-ink">What best describes you?</h2>
          </div>
          {/* Opens on "I'm worried about myself": people looking for help come first here. */}
          <PathwayTabs initial={1} onSupportPage />
          <div className="mx-auto mt-20 max-w-[720px] text-center">
            <div>
              <Eyebrow>We need your help</Eyebrow>
              <h2 className="m-0 mb-4 text-[clamp(28px,3vw,38px)] font-black leading-[1.1] text-ink">Would you like to support this cause?</h2>
              <p className="m-0 mb-7 text-lg leading-[1.55]">Find out more about who we are and how you can get involved.</p>
              <div className="mb-8 flex flex-wrap justify-center gap-3">
                <Button href="/about/" variant="purple">About us</Button>
                <Button href="/get-involved/" variant="lilac">Get involved</Button>
              </div>
              <p className="mx-auto my-0 max-w-[640px] text-[15px] leading-relaxed text-muted">It&apos;s Not Gossip is an awareness and training charity. We do not provide direct crisis support. Please contact the specialist services listed on this site if you need immediate help.</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
