"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import FileUploader, { ProcessResult } from "@/components/tools/FileUploader";
import { Download, CheckCircle } from "lucide-react";

export default function Page() {
  const [result, setResult] = useState<ProcessResult | null>(null);
  return (
    <ToolLayout icon="✂️" title="Dividir PDF" description="Separa cada página de tu PDF en archivos individuales para descargarlos por separado.">
      <FileUploader
        accept=".pdf"
        multiple={false}
        apiEndpoint="/api/dividir"
        processLabel="Dividir PDF"
        loadingLabel="Dividiendo"
        onResult={(r) => { if (!r.error) setResult(r); }}
      />
      {result?.urls && result.urls.length > 0 && (
        <div className="mt-4 card p-5 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle size={20} className="text-emerald-500" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{result.urls.length} páginas extraídas</h3>
          </div>
          <div className="space-y-2">
            {result.urls.map((item, i) => (
              <a key={i} href={item.url} download={item.filename} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors group">
                <Download size={16} className="text-blue-500 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.filename}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
