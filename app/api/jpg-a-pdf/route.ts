import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const files = form.getAll("files") as File[];
    if (files.length === 0) return NextResponse.json({ error: "No se han subido imágenes." }, { status: 400 });

    const doc = await PDFDocument.create();

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      let img;
      if (file.type === "image/png") {
        img = await doc.embedPng(bytes);
      } else {
        img = await doc.embedJpg(bytes);
      }
      const page = doc.addPage([img.width, img.height]);
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    }

    const pdfBytes = await doc.save();
    const base64 = Buffer.from(pdfBytes).toString("base64");
    return NextResponse.json({ url: `data:application/pdf;base64,${base64}`, filename: "imagenes.pdf" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error al convertir: ${msg}` }, { status: 500 });
  }
}
