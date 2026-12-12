"use client";
import { useEffect, useState } from "react";
import { ACCENT, INK, Page, SANS, SERIF } from "@/components/landing/ResumeTemplates";
import { getMyProfile } from "@/lib/profile";

/** The signed-in person's own details, read from their profile. Null while loading or when signed out. */
export function usePersonal() {
  const [state, setState] = useState({ loaded: false, data: null });
  useEffect(() => {
    let live = true;
    getMyProfile()
      .then(({ profile, email, fullName }) => {
        if (!live) return;
        const name = (profile?.full_name || fullName || email.split("@")[0] || "").trim();
        setState({
          loaded: true,
          data: {
            name: name || "Your Name",
            title: profile?.role_title || "",
            email,
            skills: profile?.skills ?? [],
            body: (profile?.resume_text || "").trim(),
          },
        });
      })
      .catch(() => live && setState({ loaded: true, data: null }));
    return () => {
      live = false;
    };
  }, []);
  return state;
}

const body = { whiteSpace: "pre-wrap", fontSize: 9.5, lineHeight: 1.4, marginTop: 4 };

function Empty() {
  return (
    <div style={{ marginTop: 6, fontSize: 10.5, color: "#999", fontStyle: "italic" }}>
      Add your resume text on your Profile page and it will appear here.
    </div>
  );
}

/** One generic renderer, styled like each template, filled with the person's own text. */
export function PersonalPage({ style, data }) {
  const { name, title, email, skills, body: text } = data;
  const contact = [title, email].filter(Boolean).join("  |  ");
  const skillLine = skills.join(", ");

  if (style === "modern") {
    const h = { color: ACCENT, fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 1.2, marginTop: 12, display: "flex", alignItems: "center", gap: 8 };
    const rule = <span style={{ flex: 1, height: 1, background: "#ddd" }} />;
    return (
      <Page font={SANS}>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>{name}</div>
        {title && <div style={{ color: ACCENT, fontWeight: 600, fontSize: 11.5 }}>{title}</div>}
        <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>{email}</div>
        {skillLine && (<><div style={h}>Skills{rule}</div><p style={{ marginTop: 3 }}>{skillLine}</p></>)}
        <div style={h}>Experience{rule}</div>
        {text ? <div style={body}>{text}</div> : <Empty />}
      </Page>
    );
  }

  if (style === "compact") {
    const h = { background: "#e4e4e0", fontWeight: 700, fontSize: 10, textTransform: "uppercase", padding: "1px 5px", marginTop: 10 };
    return (
      <Page font={SANS}>
        <div style={{ fontSize: 9.5, lineHeight: 1.5 }}>
          <div><b>Name:</b> {name}</div>
          {title && <div><b>Title:</b> {title}</div>}
          {email && <div><b>Email:</b> {email}</div>}
        </div>
        {skillLine && (<><div style={h}>Technical skills</div><p style={{ marginTop: 3 }}>{skillLine}</p></>)}
        <div style={h}>Work experience</div>
        {text ? <div style={body}>{text}</div> : <Empty />}
      </Page>
    );
  }

  const h = { fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.8, marginTop: 11, borderBottom: `1px solid ${INK}`, paddingBottom: 1 };
  return (
    <Page font={SERIF}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 700 }}>{name}</div>
        <div style={{ fontSize: 9.5, marginTop: 2 }}>{contact}</div>
      </div>
      {skillLine && (<><div style={h}>Skills</div><p style={{ marginTop: 3 }}>{skillLine}</p></>)}
      <div style={h}>Experience</div>
      {text ? <div style={body}>{text}</div> : <Empty />}
    </Page>
  );
}
