"use client";
import { useCallback, useEffect, useState } from "react";
import CaseStudyCard from "@/components/testimonials/CaseStudyCard";

const EMPTY = {
  title: "", clientLabel: "", summary: "", quote: "", outcome: "", tags: "",
  displayOrder: 0, caseRef: "", sourceRef: "", internalNotes: "",
  consentConfirmed: false, consentNote: "", piiApproved: false,
};

const FIELDS = [
  ["title", "Title (public)"],
  ["clientLabel", "Client label (public, anonymised)"],
  ["outcome", "Outcome headline (public)"],
  ["summary", "Summary (public)", 6],
  ["quote", "Client quote (public, only the client's own words)", 3],
  ["tags", "Tags, comma separated (public)"],
  ["displayOrder", "Display order"],
  ["caseRef", "Case reference (internal)"],
  ["sourceRef", "Source reference (internal)"],
  ["internalNotes", "Notes and missing data (internal)", 3],
  ["consentNote", "Consent: who, how and when (internal, required to publish)"],
];

const box = { background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "20px" };
const input = { width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: "8px", fontSize: "13px" };
const button = (primary) => ({
  padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: 600, cursor: "pointer",
  border: "1px solid " + (primary ? "#0d6efd" : "#d1d5db"),
  background: primary ? "#0d6efd" : "#fff", color: primary ? "#fff" : "#111827",
});

// Disabled buttons have to look disabled
const dimmed = (style, disabled) => (disabled ? { ...style, opacity: 0.45, cursor: "not-allowed" } : style);

const toForm = (t) =>
  Object.fromEntries(Object.keys(EMPTY).map((k) => [k, k === "tags" ? (t.tags || []).join(", ") : t[k] ?? EMPTY[k]]));

export default function TestimonialsManager() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null); // saved record, or null when creating
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const [importResult, setImportResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/testimonials");
    if (res.ok) setItems((await res.json()).testimonials);
    else setMessage("Could not load testimonials. Has the database migration been applied?");
  }, []);

  useEffect(() => { load(); }, [load]);

  const open = (t) => {
    setSelected(t);
    setForm(t ? toForm(t) : EMPTY);
    setMessage("");
  };

  const dirty = JSON.stringify(form) !== JSON.stringify(selected ? toForm(selected) : EMPTY);

  const send = async (url, method, body, done) => {
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body && JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage([json.error, ...(json.blockers || [])].join(" · "));
        return;
      }
      done(json);
      await load();
    } catch {
      setMessage("Request failed. Check your connection and sign-in.");
    } finally {
      setBusy(false);
    }
  };

  const save = () =>
    send(
      selected ? `/api/admin/testimonials/${selected.id}` : "/api/admin/testimonials",
      selected ? "PATCH" : "POST",
      form,
      (t) => { open({ blockers: [], ...t }); setMessage(t.status === "published" ? "Saved." : "Saved as draft."); }
    );

  const act = (action) =>
    send(`/api/admin/testimonials/${selected.id}`, "PATCH", { action }, (t) => {
      open(t);
      setMessage(action === "publish" ? "Published. The site updates within about 5 minutes." : "Moved back to draft.");
    });

  const remove = () => {
    if (!window.confirm(`Permanently delete "${selected.title}"?`)) return;
    send(`/api/admin/testimonials/${selected.id}`, "DELETE", null, () => open(null));
  };

  const pick = (e) => {
    setFiles([...e.target.files].filter((f) => /\.(json|csv)$/i.test(f.name)));
    setImportResult(null);
  };

  const runImport = async (commit) => {
    setBusy(true);
    setMessage("");
    try {
      const body = new FormData();
      files.forEach((f) => body.append("files", f));
      body.append("commit", String(commit));
      const res = await fetch("/api/admin/testimonials/import", { method: "POST", body });
      const json = await res.json();
      if (!res.ok) setMessage(json.error);
      else {
        setImportResult({ ...json, committed: commit });
        if (commit) await load();
      }
    } catch {
      setMessage("Import failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: "20px" }}>
      {/* Fixed, so the result shows wherever the page is scrolled */}
      {message && (
        <div role="status" style={{ position: "fixed", top: "24px", left: "50%", transform: "translateX(-50%)", zIndex: 1100, width: "max-content", maxWidth: "90vw", display: "flex", gap: "16px", alignItems: "center", fontSize: "13px", background: "#1a1a2e", color: "#fff", padding: "12px 18px", borderRadius: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}>
          {message}
          <button aria-label="Dismiss" onClick={() => setMessage("")} style={{ background: "none", border: 0, color: "#fff", cursor: "pointer", fontSize: "16px" }}>×</button>
        </div>
      )}
      <div style={box}>
        <strong style={{ fontSize: "14px" }}>Bulk import (.json or .csv, 256 KB each)</strong>
        <p style={{ fontSize: "12px", color: "#6b7280", margin: "4px 0 12px" }}>
          Import prepared write-ups only, never raw case files. Everything arrives as a draft without consent.
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", fontSize: "12px" }}>
          <label>Files <input type="file" multiple accept=".json,.csv" onChange={pick} /></label>
          <label>Folder <input type="file" webkitdirectory="" onChange={pick} /></label>
          <button style={dimmed(button(), busy || !files.length)} disabled={busy || !files.length} onClick={() => runImport(false)}>
            Preview {files.length || ""}
          </button>
          {importResult && !importResult.committed && importResult.preview.some((p) => !p.duplicate) && (
            <button style={button(true)} disabled={busy} onClick={() => runImport(true)}>Import as drafts</button>
          )}
        </div>
        {importResult && (
          <ul style={{ fontSize: "12px", margin: "12px 0 0", paddingLeft: "18px" }}>
            {importResult.committed && <li><strong>{importResult.created} draft(s) imported.</strong></li>}
            {importResult.preview.map((p, i) => (
              <li key={i}>
                {p.data.title} ({p.file}){p.duplicate && " · skipped, source reference already exists"}
                {p.pii.length > 0 && ` · check ${p.pii.map((h) => `${h.label} in ${h.field}`).join(", ")}`}
              </li>
            ))}
            {importResult.rejected.map((r, i) => (
              <li key={`r${i}`} style={{ color: "#b91c1c" }}>{r.file}: {r.reason}</li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-start" }}>
        <div style={{ ...box, flex: "1 1 220px" }}>
          <button style={{ ...button(true), width: "100%", marginBottom: "12px" }} onClick={() => open(null)}>New testimonial</button>
          {items.length === 0 && <p style={{ fontSize: "12px", color: "#6b7280" }}>No testimonials yet.</p>}
          {items.map((t) => (
            <button key={t.id} onClick={() => open(t)} style={{ ...button(), width: "100%", textAlign: "left", marginBottom: "6px", background: selected?.id === t.id ? "#eff6ff" : "#fff" }}>
              {t.displayOrder}. {t.title}
              <span style={{ display: "block", fontSize: "11px", fontWeight: 400, color: t.status === "published" ? "#15803d" : "#92400e" }}>
                {t.status}
              </span>
            </button>
          ))}
        </div>

        <div style={{ ...box, flex: "3 1 360px", minWidth: 0 }}>
          {FIELDS.map(([key, label, rows]) => {
            const props = {
              style: input,
              value: form[key],
              onChange: (e) => setForm({ ...form, [key]: e.target.value }),
            };
            return (
              <label key={key} style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "10px" }}>
                {label}
                {rows ? <textarea rows={rows} {...props} /> : <input type={key === "displayOrder" ? "number" : "text"} {...props} />}
              </label>
            );
          })}
          {[
            ["consentConfirmed", "The client has consented to this exact wording being published"],
            ["piiApproved", "I explicitly approve any contact or policy identifiers in the public text"],
          ].map(([key, label]) => (
            <label key={key} style={{ display: "flex", gap: "8px", fontSize: "12px", marginBottom: "8px" }}>
              <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} />
              {label}
            </label>
          ))}

          <p style={{ fontSize: "12px", fontWeight: 700, margin: "16px 0 8px" }}>Preview</p>
          <CaseStudyCard defaultOpen item={{ ...form, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) }} />

          {selected?.blockers?.length > 0 && selected.status !== "published" && (
            <ul style={{ fontSize: "12px", color: "#b91c1c", margin: "12px 0 0", paddingLeft: "18px" }}>
              {selected.blockers.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "16px" }}>
            <button style={dimmed(button(true), busy || !form.title.trim())} disabled={busy || !form.title.trim()} onClick={save}>Save</button>
            {selected && selected.status !== "published" && (
              <button style={dimmed(button(), busy || dirty || selected.blockers?.length > 0)} disabled={busy || dirty || selected.blockers?.length > 0} onClick={() => act("publish")}>Publish</button>
            )}
            {selected?.status === "published" && (
              <button style={button()} disabled={busy} onClick={() => act("unpublish")}>Unpublish</button>
            )}
            {selected && <button style={{ ...button(), color: "#b91c1c", marginLeft: "auto" }} disabled={busy} onClick={remove}>Delete</button>}
          </div>
          {selected && selected.status !== "published" && dirty && (
            <p style={{ fontSize: "12px", color: "#92400e", margin: "8px 0 0" }}>Save your changes before publishing.</p>
          )}
        </div>
      </div>
    </div>
  );
}
