import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const files = form.getAll("files") as File[];
    if (files.length < 2) return NextResponse.json({ error: "Necesitas al menos 2 PDFs para unir." }, { status: 400 });

    const merged = await PDFDocument.create();
    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const pages = await merged.copyPages(doc, doc.getPageIndices());
      pages.forEach(p => merged.addPage(p));
    }

    const pdfBytes = await merged.save();
    const base64 = Buffer.from(pdfBytes).toString("base64");
    return NextResponse.json({ url: `data:application/pdf;base64,${base64}`, filename: "unido.pdf" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[/api/unir]", msg);
    return NextResponse.json({ error: `Error al unir PDFs: ${msg}` }, { status: 500 });
  }
}
