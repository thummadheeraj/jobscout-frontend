import { notFound } from "next/navigation";
import { TemplateDetail } from "@/components/templates/TemplateDetail";

const SLUGS = ["classic", "modern", "compact"];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const name = slug.charAt(0).toUpperCase() + slug.slice(1);
  return { title: `${name} Resume Template | JobScout` };
}

export default async function TemplatePage({ params }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();
  return (
    <div className="mx-auto w-full max-w-[1328px] lg:border-x" style={{ borderColor: "var(--border)" }}>
      <TemplateDetail slug={slug} />
    </div>
  );
}
