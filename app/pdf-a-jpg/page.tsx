"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import FileUploader, { ProcessResult } from "@/components/tools/FileUploader";
import { Download, CheckCircle, Info } from "lucide-react";

export default function Page() {
  const [result, setResult] = useState<ProcessResult | null>(null);

  return (
    <ToolLayout icon="📸" title="PDF a JPG" description="Convierte las páginas de tu PDF en imágenes JPG de alta calidad.">
      <div className="card p-4 mb-4 flex items-start gap-3 bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900">
        <Info size={18} className="text-blue-500 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-700 dark:text-blue-300">Esta herramienta procesa el PDF y genera imágenes de cada página directamente en tu navegador.</p>
      </div>
      <FileUploader
        accept=".pdf"
        multiple={false}
        apiEndpoint="/api/pdf-a-jpg"
        processLabel="Convertir a JPG"
        loadingLabel="Convirtiendo"
        onResult={(r) => { if (!r.error) setResult(r); }}
      />
      {result?.pdfBase64 && (
        <div className="mt-4 card p-5 animate-slide-up">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle size={20} className="text-emerald-500" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100">PDF procesado</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">El PDF ha sido procesado. Descárgalo como imagen usando tu navegador o herramienta de captura.</p>
          <a
            href={`data:application/pdf;base64,${result.pdfBase64}`}
            download="documento.pdf"
            className="btn-secondary w-full justify-center"
          >
            <Download size={16} />
            Descargar PDF procesado
          </a>
        </div>
      )}
    </ToolLayout>
  );
}
