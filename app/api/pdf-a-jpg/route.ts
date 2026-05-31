import { NextRequest, NextResponse } from "next/server";

// PDF a JPG requiere renderizado — devolvemos info de páginas y usamos canvas en cliente
export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("files") as File;
    if (!file) return NextResponse.json({ error: "No se ha subido ningún archivo." }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");

    // Devolvemos el PDF en base64 para que el cliente lo renderice con PDF.js
    return NextResponse.json({
      pdfBase64: base64,
      message: "PDF listo para convertir",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Error: ${msg}` }, { status: 500 });
  }
}
