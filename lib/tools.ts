export type ToolId = "unir" | "comprimir" | "dividir" | "jpg-a-pdf" | "pdf-a-jpg" | "rotar" | "pdf-a-word" | "pdf-a-excel";

export interface ToolConfig {
  id: ToolId;
  label: string;
  description: string;
  icon: string;
  slug: string;
  color: string;
  bgColor: string;
  accept: string;
  multiple: boolean;
  apiEndpoint: string;
}

export const TOOLS: ToolConfig[] = [
  { id:"unir", label:"Unir PDFs", description:"Combina varios archivos PDF en uno solo", icon:"🔗", slug:"/unir-pdf", color:"text-blue-600", bgColor:"bg-blue-50 dark:bg-blue-950/30", accept:".pdf", multiple:true, apiEndpoint:"/api/unir" },
  { id:"comprimir", label:"Comprimir PDF", description:"Reduce el tamaño de tu PDF sin perder calidad", icon:"🗜️", slug:"/comprimir-pdf", color:"text-violet-600", bgColor:"bg-violet-50 dark:bg-violet-950/30", accept:".pdf", multiple:false, apiEndpoint:"/api/comprimir" },
  { id:"dividir", label:"Dividir PDF", description:"Separa las páginas de un PDF en archivos individuales", icon:"✂️", slug:"/dividir-pdf", color:"text-emerald-600", bgColor:"bg-emerald-50 dark:bg-emerald-950/30", accept:".pdf", multiple:false, apiEndpoint:"/api/dividir" },
  { id:"jpg-a-pdf", label:"JPG a PDF", description:"Convierte imágenes JPG o PNG en un PDF", icon:"🖼️", slug:"/jpg-a-pdf", color:"text-amber-600", bgColor:"bg-amber-50 dark:bg-amber-950/30", accept:".jpg,.jpeg,.png,.webp", multiple:true, apiEndpoint:"/api/jpg-a-pdf" },
  { id:"pdf-a-jpg", label:"PDF a JPG", description:"Convierte páginas de PDF en imágenes JPG", icon:"📸", slug:"/pdf-a-jpg", color:"text-rose-600", bgColor:"bg-rose-50 dark:bg-rose-950/30", accept:".pdf", multiple:false, apiEndpoint:"/api/pdf-a-jpg" },
  { id:"rotar", label:"Rotar PDF", description:"Rota las páginas de tu PDF en cualquier dirección", icon:"🔄", slug:"/rotar-pdf", color:"text-cyan-600", bgColor:"bg-cyan-50 dark:bg-cyan-950/30", accept:".pdf", multiple:false, apiEndpoint:"/api/rotar" },
  { id:"pdf-a-word", label:"PDF a Word", description:"Extrae el texto de un PDF en formato Word", icon:"📝", slug:"/pdf-a-word", color:"text-indigo-600", bgColor:"bg-indigo-50 dark:bg-indigo-950/30", accept:".pdf", multiple:false, apiEndpoint:"/api/pdf-a-word" },
  { id:"pdf-a-excel", label:"PDF a Excel", description:"Extrae tablas y datos de PDF a formato Excel", icon:"📊", slug:"/pdf-a-excel", color:"text-teal-600", bgColor:"bg-teal-50 dark:bg-teal-950/30", accept:".pdf", multiple:false, apiEndpoint:"/api/pdf-a-excel" },
];
