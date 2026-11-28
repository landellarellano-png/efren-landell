# Efrén Landell Arellano — CV / Portafolio

Sitio web personal (CV y portafolio) de **Efrén Landell Arellano**, AI Software Engineer: backend, cloud (AWS), Machine Learning y datos.

Es una sola página bilingüe: **español por defecto** con un botón para cambiar a **inglés**. El cambio de idioma ocurre del lado del cliente y la preferencia se guarda en el navegador.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- `next-themes` (modo claro/oscuro), `motion` (animaciones), `lucide-react` (iconos)
- Tipografías IBM Plex Sans / IBM Plex Mono vía `next/font`
- SEO: metadatos, Open Graph, JSON-LD (`Person`), `sitemap.xml`, `robots.txt`, `manifest` e iconos generados por código

## Desarrollo local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos útiles:

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
npm run lint    # ESLint
```

## Dónde editar el contenido

Todo el texto del sitio vive en archivos de contenido tipados:

| Archivo | Uso |
| --- | --- |
| `content/es.ts` | Contenido en español (idioma por defecto) |
| `content/en.ts` | Contenido en inglés |
| `content/types.ts` | Tipos compartidos (ambos idiomas deben cumplirlos) |
| `lib/site.ts` | Datos globales de SEO: nombre, título, descripción, URL, correo, redes |

Si agregas un campo en un idioma, agrégalo también en el otro; TypeScript te avisará si falta.

## Enlaces y dominio

1. **Agregar LinkedIn** (por ahora no aparece): añade esta línea al arreglo `contact` en `content/es.ts` **y** `content/en.ts` (el icono ya existe):

   ```ts
   { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/TU-PERFIL" },
   ```

   y agrega la misma URL a `sameAs` en `lib/site.ts` (datos estructurados para buscadores).
2. **Dominio del sitio**: define la variable de entorno `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://tudominio.com`, sin `/` final). Se usa para URLs canónicas, Open Graph, `sitemap.xml` y `robots.txt`. Si no está definida se usa `https://efren-landell.vercel.app`.

   Para desarrollo local puedes crear un archivo `.env.local`:

   ```bash
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

## Reemplazar el CV en PDF

El botón de descarga apunta a `public/cv-efren-landell-arellano.pdf`. Para actualizarlo, sustituye ese archivo por tu nueva versión **con el mismo nombre**. Si cambias el nombre, actualiza también la constante `CV_PATH` en `components/sidebar.tsx`.

## Despliegue en Vercel

No se necesita `vercel.json`: Vercel detecta Next.js automáticamente.

### Opción A: desde GitHub (recomendada)

1. Sube el proyecto a un repositorio de GitHub:

   ```bash
   git init
   git add .
   git commit -m "CV portfolio"
   git branch -M main
   git remote add origin https://github.com/landellarellano-png/efren-landell.git
   git push -u origin main
   ```

2. Entra a [vercel.com/new](https://vercel.com/new) y haz clic en **Import** sobre el repositorio.
3. En **Environment Variables** agrega `NEXT_PUBLIC_SITE_URL` con la URL final del sitio (por ejemplo `https://efren-landell.vercel.app` o tu dominio propio).
4. Haz clic en **Deploy**. Cada `git push` a `main` generará un nuevo despliegue automáticamente.

Si después conectas un dominio propio, actualiza `NEXT_PUBLIC_SITE_URL` y vuelve a desplegar.

### Opción B: con la CLI de Vercel

```bash
npx vercel          # primer despliegue (preview); te pedirá iniciar sesión y vincular el proyecto
npx vercel env add NEXT_PUBLIC_SITE_URL
npx vercel --prod   # despliegue a producción
```
