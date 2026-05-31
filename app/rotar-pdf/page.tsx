"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import FileUploader, { ProcessResult } from "@/components/tools/FileUploader";
import DownloadResult from "@/components/tools/DownloadResult";

export default function Page() {
  const [result, setResult] = useState<ProcessResult | null>(null);
  return (
    <ToolLayout icon="🔄" title="Rotar PDF" description="Rota las páginas de tu PDF">
      <FileUploader
        accept=".pdf"
        multiple={false}
        apiEndpoint="/api/rotar"
        processLabel="Rotar PDF"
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
