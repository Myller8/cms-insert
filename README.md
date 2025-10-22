# cms-insert

Pequeño script JS para insertar/posicionar elementos estáticos dentro de una colección CMS usando atributos `ct-cmsinsert-*`.

## Estructura de archivos

```
.
├─ cmsInsert.js
└─ README.md
```

## Uso vía jsDelivr (recomendado)

1. Haz este repo **público**.
2. Sube los archivos.
3. Usa una de estas URLs (reemplaza `<usuario>` y `<repo>`):

- **Último commit en main**:  
  `https://cdn.jsdelivr.net/gh/<usuario>/<repo>/cmsInsert.js`

- **Fijado a un tag** (crea un release/tag, por ej. `v1.0.0`):  
  `https://cdn.jsdelivr.net/gh/<usuario>/<repo>@v1.0.0/cmsInsert.js`

- **Fijado a un commit** (recomendado para estabilidad):  
  `https://cdn.jsdelivr.net/gh/<usuario>/<repo>@<commit>/cmsInsert.js`

Para forzar actualización de cache: agrega `?v=2025-10-22`

```html
<script src="https://cdn.jsdelivr.net/gh/<usuario>/<repo>/cmsInsert.js?v=2025-10-22" defer></script>
```

## Alternativa: GitHub Pages

1. Habilita **Pages** en Settings → Pages (branch `main`, carpeta `/`).
2. La URL será: `https://<usuario>.github.io/<repo>/cmsInsert.js`

> jsDelivr suele ser más rápido y ya sirve con MIME y cache correctos.

## Licencia

MIT (cámbiala si lo deseas).