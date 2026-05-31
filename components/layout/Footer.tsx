import Link from "next/link";
import { FileText, Heart } from "lucide-react";
import { TOOLS } from "@/lib/tools";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <FileText size={14} className="text-white" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">PDF<span className="text-blue-600">Conversor</span></span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">Herramientas PDF gratuitas. Sin registro, sin límites, sin complicaciones.</p>
            {/* Link a la web hermana */}
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">También te puede interesar:</p>
              <a href="https://www.aihumanizertool.online" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                ✨ AI Humanizer Tool
              </a>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Humaniza, parafrasea y corrige textos con IA</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 text-sm">Herramientas</h3>
            <ul className="space-y-2">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link href={tool.slug} className="text-sm text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                    {tool.icon} {tool.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 text-sm">Legal</h3>
            <ul className="space-y-2">
              {["Privacidad", "Términos de uso", "Cookies"].map((item) => (
                <li key={item}><Link href="#" className="text-sm text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 text-sm">Nuestras webs</h3>
            <ul className="space-y-2">
              <li><a href="https://www.aihumanizertool.online" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">✨ AI Humanizer Tool</a></li>
              <li><Link href="/" className="text-sm text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">📄 PDF Conversor Tool</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 dark:text-slate-500">© {year} PDFConversorTool. Todos los derechos reservados.</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">Hecho con <Heart size={12} className="text-rose-400" /> para simplificar tu trabajo</p>
        </div>
      </div>
    </footer>
  );
}
