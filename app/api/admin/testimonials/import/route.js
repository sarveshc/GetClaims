export const dynamic = "force-dynamic";

// POST /api/admin/testimonials/import — multipart "files" (.json / .csv), "commit" = "true" to save
// Files are parsed in memory and discarded. Everything imports as an unconsented draft.
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { cleanInput, findPii } from "@/lib/testimonials";

const MAX_FILES = 50;
const MAX_FILE_BYTES = 256 * 1024;
const MAX_TOTAL_BYTES = 2 * 1024 * 1024;
const MAX_RECORDS = 100;

function parseCsv(text) {
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const row = rows[rows.length - 1];
    if (quoted) {
      if (c !== '"') row[row.length - 1] += c;
      else if (text[i + 1] === '"') row[row.length - 1] += text[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  if (quoted) throw new Error("unclosed quote");

  const [header, ...body] = rows.filter((r) => r.some((v) => v.trim()));
  if (!header) return [];
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), r[i] ?? ""])));
}

export async function POST(request) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (Number(request.headers.get("content-length")) > MAX_TOTAL_BYTES + 64 * 1024) {
    return NextResponse.json({ error: "Upload exceeds 2 MB" }, { status: 413 });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Invalid upload" }, { status: 400 });

  const files = form.getAll("files").filter((f) => typeof f !== "string");
  if (!files.length) return NextResponse.json({ error: "No files received" }, { status: 400 });
  if (files.length > MAX_FILES) {
    return NextResponse.json({ error: `At most ${MAX_FILES} files per import` }, { status: 400 });
  }
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) {
    return NextResponse.json({ error: "Upload exceeds 2 MB" }, { status: 413 });
  }

  const rejected = [];
  const records = [];
  for (const file of files) {
    const name = file.name.slice(-120);
    const ext = name.toLowerCase().split(".").pop();
    if (!["json", "csv"].includes(ext)) {
      rejected.push({ file: name, reason: "Only .json and .csv are accepted" });
      continue;
    }
    if (file.size > MAX_FILE_BYTES) {
      rejected.push({ file: name, reason: "File exceeds 256 KB" });
      continue;
    }
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
      const parsed = ext === "json" ? [JSON.parse(text.replace(/^\uFEFF/, ""))].flat() : parseCsv(text);
      parsed.forEach((raw, i) => {
        const data = raw && typeof raw === "object" ? cleanInput(raw) : {};
        delete data.consentConfirmed;
        delete data.consentNote;
        delete data.piiApproved;
        if (!data.title) rejected.push({ file: name, reason: `Record ${i + 1} has no title` });
        else records.push({ file: name, data });
      });
    } catch {
      rejected.push({ file: name, reason: "Could not be read as UTF-8 JSON or CSV" });
    }
  }
  if (records.length > MAX_RECORDS) {
    return NextResponse.json({ error: `At most ${MAX_RECORDS} records per import` }, { status: 400 });
  }

  const refs = records.map((r) => r.data.sourceRef).filter(Boolean);
  const existing = await prisma.testimonial.findMany({
    where: { sourceRef: { in: refs } },
    select: { sourceRef: true },
  });
  const seen = new Set(existing.map((e) => e.sourceRef));
  const preview = records.map(({ file, data }) => {
    const duplicate = !!data.sourceRef && seen.has(data.sourceRef);
    if (data.sourceRef) seen.add(data.sourceRef);
    return { file, data, duplicate, pii: findPii(data) };
  });

  let created = 0;
  if (form.get("commit") === "true") {
    const result = await prisma.testimonial.createMany({
      data: preview
        .filter((p) => !p.duplicate)
        .map((p) => ({ ...p.data, status: "draft", createdBy: admin, updatedBy: admin })),
      skipDuplicates: true,
    });
    created = result.count;
  }

  return NextResponse.json({ preview, rejected, created });
}
