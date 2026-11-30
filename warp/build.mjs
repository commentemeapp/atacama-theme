// Confere os seis temas do Warp (Atacama 2.0, 30-11-2026) contra os tokens do Atacama 2.0
// (tokens/atacama.css na raiz). Os .yaml vêm do handoff 2.0 e não são mais gerados do palette.json,
// que segue só para Ghostty, iTerm2, Windows Terminal, Alacritty e Kitty (terminais.mjs).
//   node warp/build.mjs           confere
//   node warp/build.mjs --check   o mesmo (nome mantido para o gate)
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const pasta = new URL(".", import.meta.url).pathname;
const css = readFileSync(join(pasta, "../tokens/atacama.css"), "utf8");
const tokens = new Set((css.match(/#[0-9A-Fa-f]{6}\b/g) || []).map((h) => h.toUpperCase()));

const ESPERADOS = [
	"atacama_cielo_abierto.yaml",
	"atacama_noche_estrellada.yaml",
	"atacama_oasis.yaml",
	"atacama_noche_de_oasis.yaml",
	"atacama_flor_del_desierto.yaml",
	"atacama_noche_florida.yaml",
];
const NOMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];

const erros = [];
const presentes = readdirSync(pasta).filter((f) => f.endsWith(".yaml"));
for (const f of ESPERADOS) if (!presentes.includes(f)) erros.push(`${f}: falta`);
for (const f of presentes) {
	if (!ESPERADOS.includes(f)) erros.push(`${f}: não é um dos seis temas`);
	const texto = readFileSync(join(pasta, f), "utf8");
	if (!/^name: '?Atacama /m.test(texto)) erros.push(`${f}: sem name «Atacama …»`);
	for (const chave of ["accent", "cursor", "background", "foreground"])
		if (!new RegExp(`^${chave}:`, "m").test(texto)) erros.push(`${f}: sem ${chave}`);
	for (const n of NOMES) if ((texto.match(new RegExp(`^\\s+${n}:`, "gm")) || []).length !== 2) erros.push(`${f}: ${n} precisa aparecer em normal e bright`);
	// O fundo (Textura de ladrillos e Cielo estrellado, gerado pelo design-system: scripts/warp/fondos.mjs).
	const imagem = texto.match(/^background_image:\n\s+path: '([^']+)'/m)?.[1];
	if (!imagem) erros.push(`${f}: sem background_image`);
	else if (!/\.jpe?g$/i.test(imagem)) erros.push(`${f}: ${imagem} precisa ser JPG (o Warp só aceita JPG)`);
	else if (!existsSync(join(pasta, imagem))) erros.push(`${f}: ${imagem} não existe`);
	for (const h of new Set((texto.match(/#[0-9A-Fa-f]{6}\b/g) || []).map((x) => x.toUpperCase())))
		if (!tokens.has(h)) erros.push(`${f}: ${h} fora do tokens/atacama.css`);
}

if (erros.length) {
	console.error(erros.join("\n"));
	process.exit(1);
}
console.log(`ok · ${presentes.length} temas do Warp, com fundo, todas as cores nos tokens do Atacama 2.0`);
