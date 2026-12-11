# ifc2postgis Website

The marketing and documentation site for the ifc2postgis QGIS plugin. It includes a
Three.js preview of the SOE campus 3D Tiles model, screenshots of the QGIS workflow,
and links to the plugin documentation.

The browser model is a separate visualization. The plugin currently exports IFC
element vertices as `MULTIPOINT Z`; it does not create building surfaces or solids.

## Project contents

- `public/index.html` — standalone landing page.
- `public/Assets/` — plugin screenshots, icon, and locally served brand logos.
- `public/models/soe/` — local SOE campus 3D Tiles preview data.
- `src/index.js` — Three.js/3D Tiles preview initialization.
- `docs/plugin_documentation.md` — plugin usage and output guide.

## Run locally

Requirements: Node.js and npm.

```powershell
npm ci
npm start
```

The development server prints its local URL when it is ready.

Create and verify a production build with:

```powershell
npm run build
```

The production files are written to `build/`.

## Deploy on Vercel

This repository is configured as a Create React App project. In Vercel, import the
repository and use the repository root as the project root. Vercel should detect
Create React App automatically; if settings are requested, use:

| Setting | Value |
|---------|-------|
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `build` |

No environment variables or server-side functions are required. The model, screenshots,
and logos are served from `public/` and included in the build. After deployment, verify
that the home page and the model tiles load from the production domain.

## Brand asset sources

The footer links identify the technologies and institution used by or associated with
the project; the links do not imply endorsement.

- QGIS symbol: [Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/qgis.svg).
- IfcOpenShell logo: [official IfcOpenShell site](https://ifcopenshell.org/).
- Python logo: [Python community logos](https://www.python.org/community/logos/).
- PostGIS logo: [official PostGIS site](https://postgis.net/); the logo is identified
  there as [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- DeKUT logo: [official Dedan Kimathi University of Technology site](https://www.dkut.ac.ke/).

Brand names and marks remain the property of their respective owners.