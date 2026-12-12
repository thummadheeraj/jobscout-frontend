import { updateSession } from "@/utils/supabase/session";
export async function proxy(request) {
  return updateSession(request);
}
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp)$).*)"],
};
