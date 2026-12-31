// Shared rules for testimonials: sanitising, PII checks, publish gate and public shape

export const LIMITS = {
  title: 120,
  clientLabel: 80,
  summary: 1200,
  quote: 400,
  outcome: 200,
  caseRef: 80,
  sourceRef: 120,
  internalNotes: 2000,
  consentNote: 300,
};
export const MAX_TAGS = 6;
const MAX_TAG_LENGTH = 30;

export const PUBLIC_TEXT_FIELDS = ["title", "clientLabel", "summary", "quote", "outcome"];
const CONTENT_FIELDS = [...PUBLIC_TEXT_FIELDS, "tags"];

export const PUBLIC_SELECT = {
  id: true,
  title: true,
  clientLabel: true,
  summary: true,
  quote: true,
  outcome: true,
  tags: true,
};

export function sanitizeText(value, max) {
  if (typeof value !== "string") return "";
  return value
    .normalize("NFKC")
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

// Copies only known fields, so callers cannot set status or audit columns
export function cleanInput(body) {
  const data = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    if (body[field] !== undefined) data[field] = sanitizeText(body[field] ?? "", max);
  }
  for (const field of ["quote", "caseRef", "sourceRef", "internalNotes", "consentNote"]) {
    if (data[field] === "") data[field] = null;
  }
  if (body.tags !== undefined) {
    const list = Array.isArray(body.tags) ? body.tags : String(body.tags).split(/[;,]/);
    data.tags = [...new Set(list.map((t) => sanitizeText(t, MAX_TAG_LENGTH)).filter(Boolean))].slice(0, MAX_TAGS);
  }
  if (body.displayOrder !== undefined) {
    const n = Number.parseInt(body.displayOrder, 10);
    data.displayOrder = Number.isFinite(n) ? Math.max(-9999, Math.min(9999, n)) : 0;
  }
  if (body.consentConfirmed !== undefined) data.consentConfirmed = body.consentConfirmed === true;
  if (body.piiApproved !== undefined) data.piiApproved = body.piiApproved === true;
  return data;
}

export function changesContent(current, data) {
  return CONTENT_FIELDS.some(
    (f) => data[f] !== undefined && JSON.stringify(data[f]) !== JSON.stringify(current[f])
  );
}

// `always` identifiers can never be published; the rest need explicit approval
const PII_RULES = [
  { label: "PAN", always: true, re: /\b[A-Z]{5}\d{4}[A-Z]\b/i },
  { label: "Aadhaar-like number", always: true, re: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/ },
  { label: "bank IFSC code", always: true, re: /\b[A-Z]{4}0[A-Z0-9]{6}\b/i },
  { label: "email or UPI ID", re: /[\w.+-]+@[\w-]+(\.[\w-]+)*/ },
  { label: "phone number", re: /(?<!\d)(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/ },
  { label: "long number (policy, claim or account)", re: /\d{7,}/ },
  { label: "policy or complaint reference", re: /\b[A-Z]{1,5}([-/][A-Z0-9]+){3,}\b/ },
];

export function findPii(record) {
  const found = [];
  const fields = [...PUBLIC_TEXT_FIELDS.map((f) => [f, record[f]]), ["tags", (record.tags || []).join(" ")]];
  for (const [field, value] of fields) {
    if (!value) continue;
    for (const rule of PII_RULES) {
      if (rule.re.test(value)) found.push({ field, label: rule.label, always: !!rule.always });
    }
  }
  return found;
}

export function publishBlockers(record) {
  const blockers = [];
  for (const field of ["title", "clientLabel", "summary", "outcome"]) {
    if (!record[field]) blockers.push(`${field} is required`);
  }
  for (const field of PUBLIC_TEXT_FIELDS) {
    if (/pending review/i.test(record[field] || "")) blockers.push(`${field} still says "pending review"`);
  }
  if (!record.consentConfirmed) blockers.push("tick the client consent box, then Save");
  if (!record.consentNote) blockers.push('fill in "Consent: who, how and when", then Save');
  for (const hit of findPii(record)) {
    if (hit.always || !record.piiApproved) blockers.push(`${hit.field} contains a ${hit.label}`);
  }
  return blockers;
}
