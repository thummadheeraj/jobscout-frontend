import { AtsChecker } from "@/components/ats/AtsChecker";
import { AuthProvider } from "@/components/layout/AuthContext";

export const metadata = { title: "ATS Check | JobScout" };

/** Signed-in version of the ATS checker. It starts from the resume saved in the profile. */
export default function AtsCheckPage() {
  return (
    <AuthProvider authed>
      <AtsChecker />
    </AuthProvider>
  );
}
