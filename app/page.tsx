import Link from "next/link";
import { Metadata } from "next";
import { FileText, ArrowRight, Zap, ChevronDown } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import AdBanner from "@/components/ui/AdBanner";

export const metadata: Metadata = {
  title: "PDF Conversor Tool — Herramientas PDF Gratuitas Online",
  description: "Suite completa de herramientas PDF gratuitas. Unir, comprimir, dividir, rotar PDFs y convertir JPG a PDF o PDF a Word. Sin registro, 100% gratis.",
};

const benefits = [
  { icon:"⚡", title:"Instantáneo", desc:"Conversiones en segundos, sin esperas." },
  { icon:"🆓", title:"100% Gratis", desc:"Sin planes de pago ni suscripciones." },
  { icon:"🔒", title:"Privado", desc:"Tus archivos no se guardan en nuestros servidores." },
  { icon:"📱", title:"Responsive", desc:"Funciona en móvil, tablet y escritorio." },
  { icon:"🌍", title:"Sin registro", desc:"Usa las herramientas sin crear cuenta." },
  { icon:"⚙️", title:"Sin límites", desc:"Procesa todos los archivos que necesites." },
];

const faqs = [
  { q:"¿Son seguras mis subidas?", a:"Los archivos se procesan en el servidor y se eliminan inmediatamente. No los almacenamos ni compartimos." },
  { q:"¿Hay límite de tamaño de archivo?", a:"El límite es de 50MB por archivo para un procesamiento fluido." },
  { q:"¿Funciona en móvil?", a:"Sí, todas las herramientas están optimizadas para móvil y tablet." },
  { q:"¿Necesito instalar algo?", a:"No, todo funciona directamente en el navegador sin instalar nada." },
  { q:"¿Cuántos PDFs puedo procesar?", a:"Sin límites. Puedes usar las herramientas tantas veces como quieras." },
];

export default function HomePage() {
  return (
    <main>
      <AdBanner id="home-top" size="leaderboard" className="max-w-7xl mx-auto px-4 mt-4" />

      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 px-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-50 to-transparent dark:from-blue-950/20 rounded-full blur-3xl opacity-60" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6 animate-fade-in">
            <FileText size={14} />
            8 herramientas PDF · 100% gratis
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6 animate-slide-up">
            Herramientas <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">PDF Gratis</span><br />online
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Unir, comprimir, dividir, rotar PDFs y convertir entre formatos. Todo gratis, sin registro y en segundos.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/unir-pdf" className="btn-primary text-base px-8 py-3.5">
              <Zap size={18} />Empezar gratis
            </Link>
            <a href="#herramientas" className="btn-secondary text-base px-8 py-3.5">
              Ver herramientas<ChevronDown size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section id="herramientas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">Todas las herramientas</h2>
          <p className="text-slate-500 dark:text-slate-400">Elige la herramienta que necesitas</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOLS.map((tool, i) => (
            <Link key={tool.id} href={tool.slug} className="card p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group" style={{ animationDelay:`${i*80}ms` }}>
              <div className={`w-12 h-12 rounded-xl ${tool.bgColor} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>{tool.icon}</div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{tool.label}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{tool.description}</p>
              <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${tool.color}`}>Usar <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <AdBanner id="home-mid" size="leaderboard" className="max-w-7xl mx-auto px-4 mb-20" />

      {/* Benefits */}
      <section className="bg-slate-50 dark:bg-slate-950 py-20 px-4">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">¿Por qué elegirnos?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="card p-5 flex items-start gap-4">
                <span className="text-2xl">{b.icon}</span>
                <div><h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">{b.title}</h3><p className="text-sm text-slate-500 dark:text-slate-400">{b.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-10 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Procesa tus PDFs ahora</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">Sin registro, sin tarjeta, sin límites. Solo sube tu PDF y listo.</p>
          <Link href="/unir-pdf" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:-translate-y-0.5">
            <FileText size={18} />Empezar gratis
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 dark:bg-slate-950 py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Preguntas frecuentes</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="card group">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-slate-800 dark:text-slate-200 list-none">
                  {faq.q}<ChevronDown size={18} className="text-slate-400 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <div className="px-5 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AdBanner id="home-final" size="leaderboard" className="max-w-7xl mx-auto px-4 my-10" />
    </main>
  );
}
