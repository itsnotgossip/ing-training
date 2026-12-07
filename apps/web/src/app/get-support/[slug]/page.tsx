import { notFound } from "next/navigation";
import { MarkdownPage } from "@/components/MarkdownPage";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

const slugs = ["im-worried-about-myself", "worried-about-someone", "salon-professionals"];

export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata(getPage(`get-support/${slug}`), `/get-support/${slug}/`);
}

export default async function SupportPage({ params }: Props) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  return <MarkdownPage page={getPage(`get-support/${slug}`)} />;
}
