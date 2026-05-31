import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("files") as File;
    if (!file) return NextResponse.json({ error: "No se ha subido ningún archivo." }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes);

    // Re-save with compression
    const compressed = await doc.save({ useObjectStreams: true, addDefaultPage: false });
    const base64 = Buffer.from(compressed).toString("base64");
    const originalSize = bytes.byteLength;
    const newSize = compressed.byteLength;
    const saving = Math.round((1 - newSize / originalSize) * 100);

    return NextResponse.json({
      url: `data:application/pdf;base64,${base64}`,
      filename: "comprimido.pdf",
      originalSize,
      newSize,
      saving: Math.max(saving, 0),
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error al comprimir: ${msg}` }, { status: 500 });
  }
}
