"use client";
import { Download, CheckCircle } from "lucide-react";

interface DownloadResultProps {
  url: string;
  filename: string;
  label?: string;
}

export default function DownloadResult({ url, filename, label = "¡Listo! Tu archivo está preparado" }: DownloadResultProps) {
  return (
    <div className="card p-6 animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle size={24} className="text-emerald-500" />
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-100">{label}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{filename}</p>
        </div>
      </div>
      <a href={url} download={filename} className="btn-primary w-full justify-center py-3.5">
        <Download size={18} />
        Descargar {filename}
      </a>
    </div>
  );
}
