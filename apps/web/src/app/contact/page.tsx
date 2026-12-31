import { Facebook, Instagram, Mail, Phone } from "@/components/Icons";
import { Container, NeedHelpCard, PageBanner } from "@/components/Sections";
import { site } from "@/lib/site";
import { openGraph } from "@/lib/meta";

export const metadata = {
  title: "Contact",
  description: "Get in touch with It's Not Gossip by phone or email.",
  alternates: { canonical: "/contact/" },
  openGraph: openGraph({ url: "/contact/" }),
};

export default function Contact() {
  const cards = [
    { icon: <Phone />, label: "Telephone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: <Mail />, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <>
      <PageBanner eyebrow="Get in touch" title="Contact us today" image="/images/content/banner-contact.jpg" introHtml="<p><strong>Whether you’d like training for your salon, want to get involved, or have a question about our work, we’d love to hear from you.</strong></p><p>Call or email us using the details below, or find us on Facebook and Instagram. We’ll get back to you as soon as we can.</p>" />
      <section className="px-6 py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="grid content-start gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))]">
            {cards.map((c) => (
              <a key={c.label} href={c.href} className="card-hover rounded-[28px] bg-lilac p-8 text-body no-underline">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-purple">{c.icon}</span>
                <span className="block text-sm font-extrabold uppercase tracking-[.08em] text-pink">{c.label}</span>
                <span className="mt-1 block break-words text-2xl font-black text-ink">{c.value}</span>
              </a>
            ))}
            <div className="rounded-[28px] bg-blush p-8 [grid-column:1/-1]">
              <p className="m-0 mb-4 text-xl font-black text-ink">Follow us</p>
              <div className="flex flex-wrap gap-3">
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 font-extrabold text-ink no-underline hover:text-purple"><Facebook /> Facebook</a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 font-extrabold text-ink no-underline hover:text-purple"><Instagram /> Instagram</a>
              </div>
            </div>
          </div>
          <NeedHelpCard />
        </Container>
      </section>
    </>
  );
}
