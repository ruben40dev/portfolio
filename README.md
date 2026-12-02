# Rubén Fuego · Portfolio Web

Portfolio personal y profesional de **Rubén Fuego** — Desarrollador de Aplicaciones Web Full-Stack.

- **Web en vivo:** [https://ruben-fuego.vercel.app](https://ruben-fuego.vercel.app)
- **Repositorio:** [https://github.com/ruben40dev/portfolio](https://github.com/ruben40dev/portfolio)

## Cómo añadir un nuevo proyecto

1. Añade la imagen de portada en `public/projects/<nombre>.jpg`.
2. Añade una entrada nueva al array `PROJECTS` en [src/data/projects.ts](src/data/projects.ts) con su `liveUrl` y `repoUrl`.
3. Haz commit y `git push` a `main` para que Vercel lo publique automáticamente.

## Cómo actualizar la foto de perfil

La fotografía actual se carga desde `public/avatar.jpg`. Si quieres renovarla, reemplaza ese archivo manteniendo el mismo nombre o ajusta `avatarUrl` en [src/data/profile.ts](src/data/profile.ts).

## Desarrollo local

```bash
npm install
npm run dev
```
