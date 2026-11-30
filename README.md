![Atacama Theme · Seis temas de la commente.me, de día y de noche.](.github/assets/banner.png)

# Atacama Theme

**Seis temas con los colores del Atacama 2.0, el sistema de diseño de la commente.me: uno de día y uno de noche para commente.me, integram.me y smlk.me.**

Versión 2.1.0 · estable. Cambios en [vscode/CHANGELOG.md](./vscode/CHANGELOG.md).

## Instalación

```bash
code --install-extension commenteme.atacama-theme
```

Funciona en VS Code, Cursor, Windsurf y VSCodium.

## Uso

`Cmd/Ctrl + K`, `Cmd/Ctrl + T` y elige un tema Atacama. Las fuentes son las del sistema: el comando **Atacama: usar las fuentes del sistema** las pone en tu configuración. Íconos y uso completo en [`vscode/`](./vscode).

### Que incluye

| Tema | Marca | Fondo | Acento |
|---|---|---|---|
| **Atacama Cielo Abierto** | commente.me | `#FFFFFF` | `#005278` |
| **Atacama Noche Estrellada** | commente.me | `#0B1724` | `#7FBBD8` |
| **Atacama Oasis** | integram.me | `#FFFFFF` | `#226652` |
| **Atacama Noche de Oasis** | integram.me | `#0B1724` | `#85BBA9` |
| **Atacama Flor del Desierto** | smlk.me | `#FFFFFF` | `#634691` |
| **Atacama Noche Florida** | smlk.me | `#0B1724` | `#BCA0DD` |

Los seis están en VS Code y en Warp. Ghostty, iTerm2, Windows Terminal, Alacritty, Kitty y Chrome siguen con los tres sabores de la 1.x (Atacama Noche, Día y Azul) hasta pasar al Atacama 2.0.

| App | Carpeta | Estado |
|---|---|---|
| VS Code · Cursor · Windsurf · VSCodium | [`vscode/`](./vscode) | Listo |
| Zed · Neovim | Todavía no | Próximamente |
| Warp | [`warp/`](./warp) · [zip en la última versión](https://github.com/commentemeapp/atacama-theme/releases/latest) | Listo |
| Ghostty | [`ghostty/`](./ghostty) | Listo |
| iTerm2 | [`iterm2/`](./iterm2) | Listo |
| Windows Terminal | [`windows-terminal/`](./windows-terminal) | Listo |
| Alacritty | [`alacritty/`](./alacritty) | Listo |
| Kitty | [`kitty/`](./kitty) | Listo |
| Chrome · Edge · Brave · Arc | [`chrome/`](./chrome) | Listo |
| Slack | Todavía no | Próximamente |
| JetBrains · Obsidian · Raycast · Firefox | Todavía no | Próximamente |

### Por que existe

Nació en el equipo que construye tiendas en VTEX IO, Shopify y Adobe Commerce, y es público, sin costo. Los colores salen de los tokens del Atacama 2.0, [`tokens/atacama.css`](./tokens/atacama.css), los mismos del Figma: nunca de un hex copiado a mano.

## Desarrollo

VS Code y Warp toman los colores de [`tokens/atacama.css`](./tokens/atacama.css): `npm run check` en `vscode/` y `node warp/build.mjs --check` fallan si un color no está ahí. Los demás terminales siguen en [`palette.json`](./palette.json) (1.x): `node terminais.mjs` genera los temas de Ghostty, iTerm2, Windows Terminal, Alacritty y Kitty en los tres sabores, y `node terminais.mjs --check` falla si algún archivo no coincide con la paleta.

Conventional Commits; rama saliendo de `dev` y PR contra `dev`.

### Sumar un port

1. Abre un issue con el nombre de la app.
2. Usa solo los colores de `tokens/atacama.css`.
3. Suma una captura de día y otra de noche.

Desarrollo y publicación de la extensión: [`vscode/README.md`](./vscode/README.md#documentación).

## Estructura

```text
tokens/atacama.css  # los tokens del Atacama 2.0: colores de VS Code y Warp
palette.json        # colores 1.x de los demás terminales
terminais.mjs       # generador de los temas de terminal
vscode/             # extensión de VS Code, Cursor, Windsurf y VSCodium (README propio del Marketplace)
chrome/             # tema de Chrome, Edge, Brave y Arc
warp/               # los seis temas de Warp y su verificación
ghostty/  iterm2/  windows-terminal/  alacritty/  kitty/
```

## Licencia

[MIT](./LICENSE).

Contacto: hablecon@commente.me

---

_Hecho con amor y café por [zeluizr](https://github.com/zeluizr) y con la ayuda de [Claude](https://claude.ai/referral/Cz_UimA0NQ) ☕_
