"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Wordmark, Field, SecureNote } from "@/components/ui";

export default function Login() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Enter the email address your invitation was sent to."); return; }
    setErr(""); setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false, // invite-only: unknown emails are rejected
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/auth/callback`,
      },
    });
    setBusy(false);
    if (error) { setErr("We couldn't find an invitation for that email. Check the address, or contact your project lead."); return; }
    setSent(true);
  };

  return (
    <div className="fade" style={{ maxWidth: 420, margin: "0 auto", padding: "80px 22px" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 34 }}><Wordmark /></div>
      <div className="card" style={{ padding: "32px 30px" }}>
        {!sent ? (<>
          <h1 className="serif" style={{ fontSize: 24, marginBottom: 8 }}>Welcome back</h1>
          <p className="small mute" style={{ marginBottom: 22 }}>
            No passwords here. We'll email you a secure one-time link that signs you straight in.
          </p>
          <Field label="Email address" required error={err}>
            <input className={"input" + (err ? " invalid" : "")} type="email" value={email}
              placeholder="you@yourbusiness.com" autoFocus
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()} />
          </Field>
          <button className="btn btn-primary" style={{ width: "100%" }} onClick={send} disabled={busy}>
            {busy ? "Sending…" : "Email me a secure link"}
          </button>
          <div style={{ marginTop: 20 }}>
            <SecureNote>This portal is invitation-only. If you haven't received an invite, contact your project lead.</SecureNote>
          </div>
        </>) : (<>
          <div style={{ fontSize: 30, marginBottom: 12 }} aria-hidden>✉️</div>
          <h1 className="serif" style={{ fontSize: 22, marginBottom: 8 }}>Check your inbox</h1>
          <p className="small mute">
            We've sent a secure sign-in link to <b style={{ color: "var(--ink)" }}>{email}</b>.
            It expires shortly and can only be used once. You can close this tab.
          </p>
        </>)}
      </div>
    </div>
  );
}
