"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import FileUploader, { ProcessResult } from "@/components/tools/FileUploader";
import DownloadResult from "@/components/tools/DownloadResult";

export default function Page() {
  const [result, setResult] = useState<ProcessResult | null>(null);
  return (
    <ToolLayout icon="📊" title="PDF a Excel" description="Extrae datos del PDF a CSV/Excel">
      <FileUploader
        accept=".pdf"
        multiple={false}
        apiEndpoint="/api/pdf-a-excel"
        processLabel="PDF a Excel"
        loadingLabel="Procesando"
        onResult={(r) => { if (!r.error) setResult(r); }}
      />
      {result?.url && result?.filename && (
        <div className="mt-4">
          <DownloadResult url={result.url} filename={result.filename} />
        </div>
      )}
    </ToolLayout>
  );
}
