import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, degrees } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("files") as File;
    const rotation = parseInt(form.get("rotation") as string || "90");
    if (!file) return NextResponse.json({ error: "No se ha subido ningún archivo." }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const pages = doc.getPages();
    pages.forEach(p => p.setRotation(degrees((p.getRotation().angle + rotation) % 360)));

    const pdfBytes = await doc.save();
    const base64 = Buffer.from(pdfBytes).toString("base64");
    return NextResponse.json({ url: `data:application/pdf;base64,${base64}`, filename: "rotado.pdf" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error al rotar: ${msg}` }, { status: 500 });
  }
}
