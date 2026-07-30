// Almacén de contenido del sitio para el conector OficinaIA.
// Si existe content/site-content.json se usa como fuente; si no, cae al
// contenido base de src/lib/content.ts. Solo debe importarse desde el servidor.

import { promises as fs } from "node:fs";
import path from "node:path";
import { content as base, type Lang, type Content } from "@/lib/content";

export type SiteContent = Record<Lang, Content>;
export type Ajustes = Record<string, unknown>;

const DIR = path.join(process.cwd(), "content");
const ARCHIVO_CONTENIDO = path.join(DIR, "site-content.json");
const ARCHIVO_AJUSTES = path.join(DIR, "ajustes.json");

const AJUSTES_BASE: Ajustes = {
  titulo: "Victor Sandoval — IA, Automatización & Desarrollo",
  descripcion:
    "Automatizo negocios con IA que sí genera resultados. Consultoría, automatización de procesos y desarrollo de software a medida.",
  email: "hola@victorsandoval.co",
  navegacion: [
    { texto: "Inicio", url: "#hero" },
    { texto: "Servicios", url: "#servicios" },
    { texto: "Proyectos", url: "#proyectos" },
    { texto: "Proceso", url: "#proceso" },
  ],
};

export async function leerContenido(): Promise<SiteContent> {
  try {
    return JSON.parse(await fs.readFile(ARCHIVO_CONTENIDO, "utf8"));
  } catch {
    return base as unknown as SiteContent;
  }
}

export async function guardarContenido(contenido: SiteContent): Promise<void> {
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(ARCHIVO_CONTENIDO, JSON.stringify(contenido, null, 2), "utf8");
}

export async function leerAjustes(): Promise<Ajustes> {
  try {
    return JSON.parse(await fs.readFile(ARCHIVO_AJUSTES, "utf8"));
  } catch {
    return AJUSTES_BASE;
  }
}

export async function guardarAjustes(cambios: Ajustes): Promise<void> {
  const actuales = await leerAjustes();
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(
    ARCHIVO_AJUSTES,
    JSON.stringify({ ...actuales, ...cambios }, null, 2),
    "utf8",
  );
}
