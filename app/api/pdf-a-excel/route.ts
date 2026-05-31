import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("files") as File;
    if (!file) return NextResponse.json({ error: "No se ha subido ningún archivo." }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const pageCount = doc.getPageCount();

    // Generate basic CSV
    let csv = "Datos extraídos del PDF\n";
    csv += `Archivo,${file.name}\n`;
    csv += `Páginas,${pageCount}\n`;
    csv += `Fecha,${new Date().toLocaleDateString("es-ES")}\n`;
    csv += "\n";
    csv += "Columna 1,Columna 2,Columna 3\n";
    csv += "Para extracción completa de tablas,use herramientas especializadas,de OCR\n";

    const base64 = Buffer.from(csv).toString("base64");
    return NextResponse.json({
      url: `data:text/csv;base64,${base64}`,
      filename: file.name.replace(".pdf", ".csv"),
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error al convertir: ${msg}` }, { status: 500 });
  }
}
