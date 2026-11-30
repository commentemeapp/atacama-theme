<p align="center">
  <img src="assets/banner.png" width="100%" alt="Atacama Theme · Seis temas de la commente.me, de día y de noche.">
</p>

# Atacama Theme

**Seis temas para VS Code con los colores del Atacama 2.0, el sistema de diseño de la commente.me: uno de día y uno de noche para commente.me, integram.me y smlk.me.**

[![versión](https://img.shields.io/github/package-json/v/commentemeapp/atacama-theme/main?filename=vscode%2Fpackage.json&label=versi%C3%B3n&labelColor=005278&color=FFBD38)](https://marketplace.visualstudio.com/items?itemName=commenteme.atacama-theme)
[![licencia](https://img.shields.io/github/license/commentemeapp/atacama-theme?label=licencia&labelColor=005278&color=FFBD38)](./LICENSE)

## Instalación

En Quick Open de VS Code (`Cmd/Ctrl + P`):

```
ext install commenteme.atacama-theme
```

Desde el terminal, `code --install-extension commenteme.atacama-theme`. En Cursor, Windsurf y VSCodium se instala desde Open VSX con el mismo nombre. Requiere VS Code `>= 1.85.0`.

## Uso rápido

`Cmd/Ctrl + K`, `Cmd/Ctrl + T` y elige un tema Atacama. Para fijarlo en un repositorio, en `.vscode/settings.json`:

```json
{
  "workbench.colorTheme": "Atacama Noche Estrellada",
  "workbench.iconTheme": "atacama-icons",
  "workbench.productIconTheme": "atacama-product-icons"
}
```

### Fuentes

Un tema de VS Code solo lleva colores; la fuente va en la configuración. Desde el Atacama 2.0 son las fuentes del sistema, la misma pila de GitHub, y no hay nada que descargar: cada computador muestra la suya (SF Mono o Menlo en el Mac, Consolas en Windows). El comando **Atacama: usar las fuentes del sistema** escribe esto en tu configuración:

```json
"editor.fontFamily": "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace",
"editor.fontLigatures": false,
"terminal.integrated.fontFamily": "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace",
"markdown.preview.fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'"
```

La primera vez que eliges un tema Atacama, la extensión te ofrece aplicarlas una sola vez. Nunca cambia tu configuración sin que lo pidas.

## Que incluye

Una extensión, tres tipos de tema y un comando:

| Tipo | Nombre | Como activarlo |
|---|---|---|
| Color Theme | los seis Atacama | `Preferences: Color Theme` |
| File Icon Theme | Atacama Icons | `Preferences: File Icon Theme` |
| Product Icon Theme | Atacama Product Icons | `Preferences: Product Icon Theme` |
| Comando | Atacama: usar las fuentes del sistema | `Cmd/Ctrl + Shift + P` |

| Tema | Marca | Fondo | Acento |
|---|---|---|---|
| Atacama Cielo Abierto | commente.me | `#FFFFFF` | `#005278` |
| Atacama Noche Estrellada | commente.me | `#0B1724` | `#7FBBD8` |
| Atacama Oasis | integram.me | `#FFFFFF` | `#226652` |
| Atacama Noche de Oasis | integram.me | `#0B1724` | `#85BBA9` |
| Atacama Flor del Desierto | smlk.me | `#FFFFFF` | `#634691` |
| Atacama Noche Florida | smlk.me | `#0B1724` | `#BCA0DD` |

**Vienes de la 1.x?** Atacama Noche y Atacama Día ya no existen: elige Atacama Noche Estrellada o Atacama Cielo Abierto, que son los de la commente.me.

Las carpetas llevan un cuadrado de color en la esquina según el grupo: VTEX, Shopify, compartidas, IA (`.claude`, `skills`, `plugins`) y `.dante`.

## Por que existe

Nació en el equipo que construye tiendas en VTEX IO, Shopify y Adobe Commerce, y es público, sin costo. Cada color sale de los tokens del Atacama 2.0 (`tokens/atacama.css`, en la raíz del repositorio), los mismos del Figma de la commente.me.

## Documentación

### Desarrollo

```bash
git clone https://github.com/commentemeapp/atacama-theme.git
cd atacama-theme/vscode
npm install
npm run check         # valida los JSON y que cada color salga de tokens/atacama.css
npm run build:icons   # genera la fuente de Atacama Product Icons
npm run package       # genera el .vsix
```

`F5` en VS Code abre una ventana de desarrollo con la extensión cargada. Para probar el `.vsix`: `code --install-extension atacama-theme-<versión>.vsix`.

### Publicar

La publicación es manual, siempre desde `main`:

```bash
npx vsce login commenteme
npm run publish:vsce      # VS Code Marketplace
npx ovsx create-namespace commenteme -p $OVSX_PAT   # solo la primera vez
npm run publish:ovsx      # Open VSX (Cursor, Windsurf, VSCodium)
```

## Contribuir · Licencia

Conventional Commits; rama saliendo de `dev` y PR contra `dev`. Un color nuevo entra primero en el Figma y en `tokens/atacama.css`.

[MIT](./LICENSE)

---

Hecho por [commente.me](https://www.commente.me) · hablecon@commente.me
