// API del conector OficinaIA (contrato v1). Expone el contenido del sitio como
// una página por idioma ("es" y "en"); cada clave de primer nivel del contenido
// (hero, services, projects…) viaja como una sección tipo "personalizado".

import { crearConector, type Bloque } from "@oficinaia/connector";
import { revalidatePath } from "next/cache";
import {
  leerContenido,
  guardarContenido,
  leerAjustes,
  guardarAjustes,
  type SiteContent,
} from "@/lib/content-store";
import type { Lang } from "@/lib/content";

export const runtime = "nodejs";

const IDIOMAS: Record<Lang, string> = { es: "Inicio (Español)", en: "Inicio (English)" };

const esIdioma = (id: string): id is Lang => id === "es" || id === "en";

function aSecciones(contenido: SiteContent, lang: Lang): Bloque[] {
  return Object.entries(contenido[lang]).map(([id, props]) => ({
    id,
    tipo: "personalizado",
    props: props as Record<string, unknown>,
  }));
}

function obtenerConector() {
  const token = process.env.OFICINAIA_TOKEN;
  if (!token || token.length < 16) return null;

  return crearConector({
    token,
    sitio: {
      nombre: "Victor Sandoval",
      url: "https://victorsandoval.co",
      stack: "nextjs",
    },
    bloques: ["personalizado"],
    paginas: {
      listar: async () =>
        (Object.keys(IDIOMAS) as Lang[]).map((id) => ({
          id,
          titulo: IDIOMAS[id],
          ruta: "/",
          status: "publicada" as const,
        })),
      leer: async (id) => {
        if (!esIdioma(id)) return null;
        const contenido = await leerContenido();
        return {
          id,
          titulo: IDIOMAS[id],
          ruta: "/",
          status: "publicada" as const,
          secciones: aSecciones(contenido, id),
        };
      },
      actualizar: async (id, datos) => {
        if (!esIdioma(id) || !datos.secciones) return;
        const contenido = await leerContenido();
        const lang = { ...(contenido[id] as Record<string, unknown>) };
        for (const seccion of datos.secciones) lang[seccion.id] = seccion.props;
        await guardarContenido({ ...contenido, [id]: lang } as SiteContent);
      },
    },
    ajustes: {
      leer: () => leerAjustes(),
      actualizar: (cambios) => guardarAjustes(cambios),
    },
    publicar: async () => {
      revalidatePath("/", "layout");
      return { ok: true, detalle: "ruta / revalidada" };
    },
  });
}

async function manejar(req: Request): Promise<Response> {
  const conector = obtenerConector();
  if (!conector) {
    return Response.json(
      { error: "no_configurado", detalle: "falta OFICINAIA_TOKEN (mínimo 16 caracteres)" },
      { status: 503 },
    );
  }
  return conector.manejar(req);
}

export { manejar as GET, manejar as POST, manejar as PUT, manejar as PATCH, manejar as DELETE };
