import { AuthProvider } from "@/components/layout/AuthContext";
import { TemplateGallery } from "@/components/templates/TemplateGallery";

export const metadata = { title: "Templates | JobScout" };

/** Signed-in version of the templates page. Each template shows the person's own saved resume. */
export default function ResumeTemplatesPage() {
  return (
    <AuthProvider authed>
      <h1 className="display mb-1 text-4xl" style={{ color: "var(--foreground-strong)" }}>
        Templates
      </h1>
      <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
        Your resume in each layout. Open one to see it full size.
      </p>
      <div className="-mx-6 md:-mx-10">
        <TemplateGallery base="/resume-templates" />
      </div>
    </AuthProvider>
  );
}
