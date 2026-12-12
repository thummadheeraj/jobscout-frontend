"use client";
import { createContext, useContext } from "react";
import { ButtonLink } from "@/components/ui/Button";

const AuthContext = createContext(false);

/** Tells public pages (ATS check, templates) whether the visitor is signed in. */
export function AuthProvider({ authed, children }) {
  return <AuthContext.Provider value={authed}>{children}</AuthContext.Provider>;
}

export const useAuthed = () => useContext(AuthContext);

/** Shows its children only to visitors who are not signed in (sign-up captions, for example). */
export function GuestOnly({ children }) {
  return useAuthed() ? null : children;
}

/** A call-to-action button: "sign up" for guests, straight to the Tailor page for signed-in users. */
export function CtaLink({ authedLabel = "Go to Tailor", authedHref = "/tailor", children, ...rest }) {
  const authed = useAuthed();
  return (
    <ButtonLink {...rest} href={authed ? authedHref : "/signup"}>
      {authed ? authedLabel : children}
    </ButtonLink>
  );
}
