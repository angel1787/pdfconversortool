import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.pdfconversortool.online";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/unir-pdf`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/comprimir-pdf`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/dividir-pdf`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/jpg-a-pdf`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pdf-a-jpg`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/rotar-pdf`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pdf-a-word`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pdf-a-excel`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
}
