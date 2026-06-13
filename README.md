# Asesoría Suiza · Webs

Todas las webs / funnels de **Swiss Consulting** (Portillo & Lukas) en un único
proyecto. Cada web vive en su propia carpeta bajo `src/webs/`, lista para
levantarse en local.

## Cómo levantarlas en local

Requisitos: [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install
npm run dev
```

Abre lo que indique la terminal (por defecto **http://localhost:5173**).
La página de inicio (`/`) lista todas las webs con enlaces a cada ruta.

Para servir una build optimizada:

```bash
npm run build
npm run preview
```

## Estructura — una carpeta por web

| Carpeta | Web | Rutas |
|---|---|---|
| `src/webs/guia` | Guía (Lead Magnet) | `/AsesoriaSuizaGuia` · `/LukasGuia` (+ `/form`, `/thx`) |
| `src/webs/vsl` | VSL · Método Estratégico | `/AsesoriaSuiza` |
| `src/webs/trabajo` | Trabajo Construcción Suiza | `/suizatrabajo` (Portillo) · `/trabajosuiza` (Lukas) (+ `/thx`) |
| `src/webs/webinar` | Webinar | `/AsesoriaSuizaWebinar` · `/LukasWebinar` (+ `/agendar`, `/thx`, `/con-trabajo`, `/replay`) |
| `src/webs/swiss` | Swiss Consulting (test viabilidad) | `/swiss-consulting` (Portillo) · `/swiss-seguros` (Lukas) (+ `/diagnostico`, `/reservada`) |

Código compartido (sistema de diseño y datos):

- `src/shared/theme.jsx` — colores, tipografías, `Shell`, `Header`, `Footer`, animaciones.
- `src/shared/suiza-empresas.js` — directorio de empresas usado en la thank-you de Trabajo.

## Formularios y `/api`

Las webs envían los formularios a endpoints relativos `/api/*` (captura de leads,
webinar, traducción de CV, etc.). En desarrollo, Vite hace **proxy** de `/api`
hacia producción (`https://central.blackwolfsec.io`) para que los formularios
sigan funcionando sin levantar el backend.

Para apuntar a otro backend:

```bash
API_TARGET=http://localhost:3000 npm run dev
```

> Ojo: con la configuración por defecto, los formularios enviados desde local
> impactan el backend **de producción**. Cambia `API_TARGET` si quieres pruebas aisladas.
