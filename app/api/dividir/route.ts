import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("files") as File;
    if (!file) return NextResponse.json({ error: "No se ha subido ningún archivo." }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const total = doc.getPageCount();
    const urls: { url: string; filename: string }[] = [];

    for (let i = 0; i < total; i++) {
      const single = await PDFDocument.create();
      const [page] = await single.copyPages(doc, [i]);
      single.addPage(page);
      const pageBytes = await single.save();
      const base64 = Buffer.from(pageBytes).toString("base64");
      urls.push({ url: `data:application/pdf;base64,${base64}`, filename: `pagina-${i + 1}.pdf` });
    }

    return NextResponse.json({ urls });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error al dividir: ${msg}` }, { status: 500 });
  }
}
