"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Wordmark } from "@/components/ui";

const NAV = [
  ["/dashboard", "Dashboard", "▤"], ["/application", "Application", "✎"],
  ["/contract", "Agreement", "§"], ["/assets", "Brand board", "◧"],
  ["/project", "Next steps", "→"], ["/support", "Support", "?"],
];
const IDLE_MS = 15 * 60 * 1000; // 15 minutes

export default function Shell({ name, children }) {
  const path = usePathname();
  const router = useRouter();
  const [idle, setIdle] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    const reset = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setIdle(true), IDLE_MS); };
    const evs = ["mousemove", "keydown", "click", "scroll"];
    evs.forEach((e) => window.addEventListener(e, reset));
    reset();
    return () => { clearTimeout(timer.current); evs.forEach((e) => window.removeEventListener(e, reset)); };
  }, []);

  const signOut = async () => {
    await createClient().auth.signOut();
    router.push("/login"); router.refresh();
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside className="sidebar" style={{ width: 232, flexShrink: 0, borderRight: "1px solid var(--line-soft)",
        padding: "26px 20px", display: "flex", flexDirection: "column", gap: 4,
        position: "sticky", top: 0, height: "100vh", background: "#fff" }}>
        <div style={{ marginBottom: 30 }}><Wordmark /></div>
        {NAV.map(([href, label, icon]) => (
          <Link key={href} href={href} className={"navlink" + (path === href ? " on" : "")}>
            <span aria-hidden style={{ width: 18, textAlign: "center",
              color: path === href ? "var(--blue)" : "var(--mute)" }}>{icon}</span>{label}
          </Link>
        ))}
        <div style={{ flex: 1 }} />
        <div className="small mute" style={{ padding: "10px 4px", borderTop: "1px solid var(--line-soft)" }}>
          <div style={{ fontWeight: 700, color: "var(--ink)" }}>{name}</div>
          <div style={{ fontSize: 12 }}>Website project</div>
        </div>
        <button className="navlink" onClick={signOut}><span aria-hidden style={{ width: 18, textAlign: "center" }}>⎋</span>Sign out</button>
      </aside>

      <main style={{ flex: 1, padding: "34px clamp(20px,4vw,48px) 90px", maxWidth: 900 }}>{children}</main>

      <nav className="mobilenav" style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff",
        borderTop: "1px solid var(--line)", display: "none", justifyContent: "space-around",
        padding: "8px 6px calc(8px + env(safe-area-inset-bottom))", zIndex: 40 }}>
        {NAV.slice(0, 5).map(([href, label, icon]) => (
          <Link key={href} href={href} style={{ display: "flex", flexDirection: "column", alignItems: "center",
            gap: 2, textDecoration: "none", font: "600 10.5px 'Hanken Grotesk'",
            color: path === href ? "var(--blue)" : "var(--mute)" }}>
            <span style={{ fontSize: 16 }} aria-hidden>{icon}</span>{label.split(" ")[0]}
          </Link>
        ))}
      </nav>

      {idle && (
        <div className="modal-bg" role="dialog" aria-modal="true">
          <div className="card" style={{ maxWidth: 380, width: "100%", padding: "28px 26px", textAlign: "center" }}>
            <h3 className="serif" style={{ fontSize: 20, marginBottom: 8 }}>Still there?</h3>
            <p className="small mute" style={{ marginBottom: 20 }}>
              For your security, we sign you out after 15 minutes of inactivity. Your progress is saved.
            </p>
            <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => setIdle(false)}>Stay signed in</button>
            <button className="btn btn-ghost" style={{ width: "100%", marginTop: 10 }} onClick={signOut}>Sign out</button>
          </div>
        </div>
      )}
    </div>
  );
}
