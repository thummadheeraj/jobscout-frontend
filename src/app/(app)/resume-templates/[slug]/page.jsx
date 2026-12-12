import { notFound } from "next/navigation";
import { AuthProvider } from "@/components/layout/AuthContext";
import { TemplateDetail } from "@/components/templates/TemplateDetail";

const SLUGS = ["classic", "modern", "compact"];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export default async function ResumeTemplatePage({ params }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug)) notFound();
  return (
    <AuthProvider authed>
      <div className="-mx-6 md:-mx-10">
        <TemplateDetail slug={slug} base="/resume-templates" />
      </div>
    </AuthProvider>
  );
}
