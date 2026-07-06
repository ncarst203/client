"use client";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

/* Step-up authentication: emails the signed-in user a 6-digit code and
   verifies it before the sensitive action proceeds. Swap for supabase.auth.mfa
   challenges if you enroll TOTP/WebAuthn factors later. */
export default function StepUp({ action, onDone, onCancel }) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const refs = useRef([]);
  const supabase = createClient();

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setEmail(user.email);
      await supabase.auth.signInWithOtp({ email: user.email, options: { shouldCreateUser: false } });
    })();
  }, []);

  const type = (i, v) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...digits]; next[i] = v; setDigits(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };

  const verify = async () => {
    setBusy(true); setErr("");
    const { error } = await supabase.auth.verifyOtp({ email, token: digits.join(""), type: "email" });
    setBusy(false);
    if (error) { setErr("That code didn't match. Check the newest email and try again."); return; }
    onDone();
  };

  return (
    <div className="modal-bg" role="dialog" aria-modal="true" aria-label="Confirm it's you">
      <div className="card" style={{ maxWidth: 400, width: "100%", padding: "30px 28px", textAlign: "center" }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Extra verification</div>
        <h3 className="serif" style={{ fontSize: 21, marginBottom: 8 }}>Confirm it's you</h3>
        <p className="small mute" style={{ marginBottom: 22 }}>
          {action} is a sensitive action, so we've emailed a 6-digit code to {email || "your address"}.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 8 }}>
          {digits.map((d, i) => (
            <input key={i} ref={(el) => (refs.current[i] = el)} className="code-box" value={d}
              inputMode="numeric" maxLength={1} aria-label={`Digit ${i + 1}`}
              onChange={(e) => type(i, e.target.value)} autoFocus={i === 0} />
          ))}
        </div>
        {err && <div className="errmsg" style={{ marginBottom: 8 }}>{err}</div>}
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 10 }}
          disabled={digits.some((d) => !d) || busy} onClick={verify}>
          {busy ? "Verifying…" : "Verify and continue"}
        </button>
        <button className="btn btn-ghost" style={{ width: "100%", marginTop: 10 }} onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
