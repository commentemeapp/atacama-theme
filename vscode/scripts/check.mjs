// Gate do port VS Code: JSON válido, caminhos dos ícones existentes e toda cor dos temas saindo
// dos tokens do Atacama 2.0 (tokens/atacama.css, a cópia do handoff 2.0 na raiz do repositório).
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";

const raiz = new URL("..", import.meta.url).pathname;
const ler = (p) => JSON.parse(readFileSync(join(raiz, p), "utf8"));
const erros = [];

const css = readFileSync(join(raiz, "../tokens/atacama.css"), "utf8");
const permitidas = new Set((css.match(/#[0-9A-Fa-f]{6}\b/g) || []).map((h) => h.toUpperCase()));

// O preto das sombras.
const tokens = { "#000000": "sombra" };
// Vieram do atacama-tema-2.0.0.vsix (30-11-2026) sem estar nos tokens. Pendente de decisão:
// entrar no Figma e no atacama.css, ou ser trocadas por uma cor de lá.
const pendentes = {
	"#004260": "cielo noche",
	"#0F1E2D": "noches",
	"#1B5242": "cacto noche",
	"#41566A": "noches",
	"#503976": "flor noche",
	"#6F8798": "noches",
	"#A9B6BD": "días",
	"#B0502F": "días",
	"#E6A07F": "noches",
	"#EEF2F5": "días",
	"#F7F9FA": "días",
};

const pkg = ler("package.json");
for (const t of pkg.contributes.themes) {
	let tema;
	try { tema = ler(t.path); } catch (e) { erros.push(`${t.path}: JSON inválido (${e.message})`); continue; }
	if (tema.name !== t.label) erros.push(`${t.path}: name «${tema.name}» difere do label «${t.label}»`);
	const hexes = JSON.stringify(tema).match(/#[0-9A-Fa-f]{6,8}\b/g) || [];
	for (const h of new Set(hexes.map((x) => x.slice(0, 7).toUpperCase()))) {
		if (!permitidas.has(h) && !(h in tokens) && !(h in pendentes)) erros.push(`${t.path}: ${h} fora do palette.json`);
	}
}

for (const it of [...pkg.contributes.iconThemes, ...pkg.contributes.productIconThemes]) {
	const j = ler(it.path);
	const base = dirname(join(raiz, it.path));
	for (const [id, d] of Object.entries(j.iconDefinitions || {})) {
		if (d.iconPath && !existsSync(join(base, d.iconPath))) erros.push(`${it.path}: ${id} aponta para ${d.iconPath}, que não existe`);
	}
}

const svgs = readdirSync(join(raiz, "product-icons/src")).filter((f) => f.endsWith(".svg")).length;
const codepoints = Object.keys(ler("product-icons/codepoints.json")).length;
if (svgs !== codepoints) erros.push(`product-icons: ${svgs} SVG e ${codepoints} codepoints`);

if (erros.length) {
	console.error(erros.join("\n"));
	process.exit(1);
}
console.log(`ok · ${pkg.contributes.themes.length} temas, ${Object.keys(pendentes).length} cores pendentes de decisão (scripts/check.mjs)`);
