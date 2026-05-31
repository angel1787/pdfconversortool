"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import FileUploader, { ProcessResult } from "@/components/tools/FileUploader";
import DownloadResult from "@/components/tools/DownloadResult";

export default function Page() {
  const [result, setResult] = useState<ProcessResult | null>(null);
  return (
    <ToolLayout icon="🖼️" title="JPG a PDF" description="Convierte imágenes a PDF">
      <FileUploader
        accept=".jpg,.jpeg,.png,.webp"
        multiple={true}
        apiEndpoint="/api/jpg-a-pdf"
        processLabel="JPG a PDF"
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
