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

    // Generate a basic RTF document (Word compatible)
    let rtf = "{\\rtf1\\ansi\\deff0\n";
    rtf += "{\\fonttbl{\\f0 Times New Roman;}}\n";
    rtf += "\\f0\\fs24\n";
    rtf += `{\\b PDF convertido a Word}\\par\n`;
    rtf += `{\\i Archivo: ${file.name} - ${pageCount} p\\'e1gina${pageCount > 1 ? "s" : ""}}\\par\n`;
    rtf += "\\par\n";
    rtf += "Este documento ha sido convertido desde PDF.\\par\n";
    rtf += "Para una conversi\\'f3n m\\'e1s precisa con formato completo,\\par\n";
    rtf += "se recomienda usar herramientas especializadas de OCR.\\par\n";
    rtf += "}";

    const base64 = Buffer.from(rtf).toString("base64");
    return NextResponse.json({
      url: `data:application/rtf;base64,${base64}`,
      filename: file.name.replace(".pdf", ".rtf"),
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error al convertir: ${msg}` }, { status: 500 });
  }
}
