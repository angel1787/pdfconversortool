"use client";
import { useState, useRef, useCallback, ReactNode } from "react";
import { Upload, X, FileText, Image as ImageIcon } from "lucide-react";
import LoadingDots from "@/components/ui/LoadingDots";

interface FileUploaderProps {
  accept: string;
  multiple: boolean;
  apiEndpoint: string;
  processLabel: string;
  loadingLabel: string;
  extraBody?: Record<string, string>;
  extraOptions?: ReactNode;
  onResult: (data: ProcessResult) => void;
}

export interface ProcessResult {
  url?: string;
  filename?: string;
  error?: string;
  urls?: { url: string; filename: string }[];
  pdfBase64?: string;
  saving?: number;
  originalSize?: number;
  newSize?: number;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileUploader({ accept, multiple, apiEndpoint, processLabel, loadingLabel, extraBody = {}, extraOptions, onResult }: FileUploaderProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((newFiles: FileList | null) => {
    if (!newFiles) return;
    const arr = Array.from(newFiles);
    setFiles(prev => multiple ? [...prev, ...arr] : arr);
    setError("");
  }, [multiple]);

  function removeFile(i: number) {
    setFiles(prev => prev.filter((_, idx) => idx !== i));
  }

  async function handleProcess() {
    if (files.length === 0) return;
    setLoading(true); setError("");
    try {
      const form = new FormData();
      files.forEach(f => form.append("files", f));
      Object.entries(extraBody).forEach(([k, v]) => form.append(k, v));
      const res = await fetch(apiEndpoint, { method: "POST", body: form });
      const data = await res.json();
      if (data.error) { setError(data.error); onResult({ error: data.error }); }
      else { onResult(data); }
    } catch {
      setError("Error de conexión. Inténtalo de nuevo.");
    } finally { setLoading(false); }
  }

  const isImage = (f: File) => f.type.startsWith("image/");

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Drop zone */}
      <div
        className={`drop-zone ${dragging ? "drop-zone-active" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
      >
        <input ref={inputRef} type="file" accept={accept} multiple={multiple} className="hidden" onChange={e => addFiles(e.target.files)} />
        <Upload size={32} className="mx-auto text-blue-400 mb-3" />
        <p className="font-semibold text-slate-700 dark:text-slate-200">Arrastra aquí tus archivos</p>
        <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">o haz clic para seleccionarlos</p>
        <p className="text-xs text-slate-300 dark:text-slate-600 mt-2">{accept.replace(/\./g, "").toUpperCase()}</p>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="card p-4 space-y-2">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">{files.length} archivo{files.length > 1 ? "s" : ""} seleccionado{files.length > 1 ? "s" : ""}</p>
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800">
              {isImage(f) ? <ImageIcon size={18} className="text-amber-500 shrink-0" /> : <FileText size={18} className="text-blue-500 shrink-0" />}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">{f.name}</p>
                <p className="text-xs text-slate-400">{formatSize(f.size)}</p>
              </div>
              <button onClick={() => removeFile(i)} className="text-slate-400 hover:text-red-500 transition-colors"><X size={16} /></button>
            </div>
          ))}
        </div>
      )}

      {/* Extra options */}
      {extraOptions && <div className="card p-4">{extraOptions}</div>}

      {/* Process button */}
      <button onClick={handleProcess} disabled={loading || files.length === 0} className="btn-primary w-full justify-center py-3.5 text-base">
        <Upload size={18} />
        {loading ? `${loadingLabel}…` : processLabel}
      </button>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm animate-fade-in">
          {error}
        </div>
      )}

      {loading && <div className="card p-6"><LoadingDots label={loadingLabel} /></div>}
    </div>
  );
}
