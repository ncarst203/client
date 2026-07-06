export const Wordmark = () => (
  <span style={{ display: "flex", alignItems: "baseline", gap: 8, whiteSpace: "nowrap" }}>
    <span className="serif" style={{ fontSize: 19 }}>Southern True</span>
    <span style={{ fontSize: 10.5, letterSpacing: ".22em", fontWeight: 700, color: "var(--blue)" }}>DIGITAL</span>
  </span>
);

export const Check = ({ on }) => (
  <span aria-hidden style={{
    width: 18, height: 18, borderRadius: 5, flexShrink: 0, display: "inline-flex",
    alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700,
    border: on ? "none" : "1.5px solid var(--line)",
    background: on ? "var(--ok)" : "#fff", color: "#fff" }}>{on ? "✓" : ""}</span>
);

export const Field = ({ label, required, error, help, children }) => (
  <div style={{ marginBottom: 18 }}>
    <label className="label">{label} {required && <span style={{ color: "var(--blue)" }}>*</span>}</label>
    {children}
    {error ? <div className="errmsg" role="alert">{error}</div> : help ? <div className="help">{help}</div> : null}
  </div>
);

export const Choice = ({ type = "radio", name, checked, onChange, children }) => (
  <label className={"opt" + (checked ? " on" : "")}>
    <input type={type} name={name} checked={checked} onChange={onChange} />
    <span style={{ fontSize: 14.5 }}>{children}</span>
  </label>
);

export const SecureNote = ({ children }) => (
  <div className="securenote"><span aria-hidden>🔒</span><span>{children}</span></div>
);
