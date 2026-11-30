# Atacama Theme · Warp

**Los seis temas Atacama para el terminal Warp: uno de día y uno de noche para cada marca de la commente.me, con la Textura de ladrillos y el cielo estrellado de fondo.**

| Tema | Marca | Fondo | Acento |
| --- | --- | --- | --- |
| **Atacama Cielo Abierto** | commente.me | `#FFFFFF` | `#005278` |
| **Atacama Noche Estrellada** | commente.me | `#0B1724` | `#7FBBD8` |
| **Atacama Oasis** | integram.me | `#FFFFFF` | `#226652` |
| **Atacama Noche de Oasis** | integram.me | `#0B1724` | `#85BBA9` |
| **Atacama Flor del Desierto** | smlk.me | `#FFFFFF` | `#634691` |
| **Atacama Noche Florida** | smlk.me | `#0B1724` | `#BCA0DD` |

## Instalación

Baja `atacama-temas-warp.zip` de la [última versión](https://github.com/commentemeapp/atacama-theme/releases/latest), descomprímelo y copia los temas con sus fondos:

```sh
mkdir -p ~/.warp/themes && cp atacama-warp/themes/* ~/.warp/themes/
```

O baja uno solo desde este repositorio, el `.yaml` y su fondo `.jpg` juntos:

```sh
mkdir -p ~/.warp/themes
for f in atacama_noche_estrellada.yaml atacama_noche_estrellada.jpg; do
  curl -fsSL -o ~/.warp/themes/$f https://raw.githubusercontent.com/commentemeapp/atacama-theme/main/warp/$f
done
```

Linux: la carpeta es `${XDG_DATA_HOME:-$HOME/.local/share}/warp-terminal/themes/`. Windows: `%APPDATA%\warp\Warp\data\themes\`.

## Uso rápido

En Warp, **Settings › Appearance › Themes** y elige un tema Atacama. La primera vez Warp puede tardar unos minutos en verlos; si no aparecen, reinicia Warp. Para seguir el modo del sistema, activa **Sync with OS** y elige el de día para claro y el de noche para oscuro.

### Fuente

La fuente no va en el tema. Usa la mono del sistema: en **Settings › Appearance › Text** elige **Menlo**, que ya viene en el Mac, o **SF Mono** si la instalaste desde [developer.apple.com/fonts](https://developer.apple.com/fonts/); tamaño **14** y entrelínea **1,35**. La fuente y las ligaduras también van en `~/.warp/settings.toml`:

```toml
[appearance.text]
font_name = "Menlo"
ligature_rendering_enabled = false
```

En «Agent font» deja la fuente del sistema.

## Que incluye

- Los seis `.yaml`: fondo, texto, acento, cursor y los 16 colores ANSI, todos de los tokens del Atacama 2.0 (`tokens/atacama.css`, en la raíz).
- Los seis `.jpg` de fondo (2560 × 1600; Warp solo acepta JPG): la Textura de ladrillos transparente y el cielo estrellado, en el color de cada marca, de día y de noche. Salen del sistema de diseño de la commente.me, con las mismas piezas de los sitios.
- `build.mjs`: `node warp/build.mjs --check` confirma que están los seis, que cada uno tiene su fondo y que cada color sale de los tokens.

## Contribuir · Licencia

Issues y pull requests en [commentemeapp/atacama-theme](https://github.com/commentemeapp/atacama-theme). [MIT](../LICENSE).

---

Hecho por [commente.me](https://www.commente.me) · hablecon@commente.me
