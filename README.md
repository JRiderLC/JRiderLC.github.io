# JRiderLC — Portfolio

Portfolio personal de Jorge Rider Lopez Calvo. Sitio estático construido con React y Vite, preparado para GitHub Pages. Usa tipografías del sistema y vistas previas hechas con CSS para reducir solicitudes externas y consumo de datos.

## Requisitos

- Node.js 22.12 o superior (Node 24 recomendado).
- pnpm 12.14.0.

## Ejecutar localmente

```bash
pnpm install
pnpm dev
```

Vite mostrará una dirección local, normalmente `http://localhost:5173/`.

## Comprobar la versión de producción

```bash
pnpm build
pnpm preview
```

El sitio compilado se genera en `dist/`.

## Publicar en GitHub Pages

La configuración actual está preparada para el repositorio de usuario `JRiderLC.github.io`, que publica el sitio en la raíz `https://jriderlc.github.io/`.

1. Crea en GitHub un repositorio público llamado exactamente `JRiderLC.github.io`.
2. Sube el contenido de esta carpeta a la rama `main`.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment → Source**, selecciona **GitHub Actions**.
5. Abre la pestaña **Actions** y espera a que termine el flujo `Deploy portfolio to GitHub Pages`.
6. Cuando el flujo termine correctamente, abre `https://jriderlc.github.io/`.

Cada `git push` a `main` ejecutará el despliegue automáticamente.

### Si usas un repositorio con otro nombre

En `vite.config.js`, cambia `base: '/'` por `base: '/NOMBRE-DEL-REPOSITORIO/'`.

## Personalizar el contenido

- Nombre, GitHub y ubicación: `src/data.js`, objeto `profile`.
- Textos en español e inglés: `src/data.js`, objetos `content.es` y `content.en`.
- Enlaces de los proyectos: `src/App.jsx`, objetos del arreglo `projects`.
- Estilos, colores y diseño responsive: `src/styles.css`.
- Título y descripción para buscadores: `index.html`.

## Proyectos mostrados

- `casamayor-arcadi`: demostración frontend de tienda online.
- `crochet-con-kalis`: demostración frontend de catálogo y pedidos.
- `Business Manager`: concepto marcado como proyecto en desarrollo; no se presenta como una aplicación terminada.

## Notas

- No se usa backend en el portfolio. GitHub Pages aloja sitios estáticos; las APIs y bases de datos de otros proyectos deben desplegarse por separado.
- No se han agregado testimonios, clientes, métricas comerciales ni datos de contacto inventados.
- El sitio no carga imágenes remotas; las vistas previas de los proyectos están dibujadas con CSS para reducir solicitudes y consumo de datos.
