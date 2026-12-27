// Baixa do InfoDengue os casos e o nível de alerta dos municípios do Piauí e grava em src/infodengue.json.
// Uso: npm run infodengue            (ano 2026)
//      npm run infodengue -- 2027    (outro ano)
import { readFile, writeFile } from "node:fs/promises";

const ano = Number(process.argv[2]) || 2026;
const IBGE = "https://servicodados.ibge.gov.br/api/v1/localidades/estados/22/municipios";
const API = "https://info.dengue.mat.br/api/alertcity";
const SAIDA = new URL("../src/infodengue.json", import.meta.url);
const pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function json(url, tentativas = 3) {
  for (let t = 1; ; t++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      if (t >= tentativas) throw e;
      await pausa(2000 * t);
    }
  }
}

function resumir(linhas) {
  if (!Array.isArray(linhas) || !linhas.length) throw new Error("sem semanas na resposta");
  const s = [...linhas].sort((a, b) => a.SE - b.SE);
  const semana = (l) => l.SE % 100;
  const pico = s.reduce((m, l) => (l.casos > m.casos ? l : m));
  const ultima = s[s.length - 1];
  return {
    casos: Math.round(s.reduce((t, l) => t + (l.casos || 0), 0)),
    pico: Math.round(pico.casos || 0),
    picoSE: semana(pico),
    nivel: ultima.nivel,
    se: semana(ultima),
  };
}

const lista = await json(IBGE);
const municipios = {};
const falhas = [];
let feitos = 0;
const fila = [...lista];

async function trabalhar() {
  for (let m = fila.shift(); m; m = fila.shift()) {
    const url = `${API}?geocode=${m.id}&disease=dengue&format=json&ew_start=1&ew_end=53&ey_start=${ano}&ey_end=${ano}`;
    try {
      municipios[m.nome] = resumir(await json(url));
    } catch (e) {
      falhas.push(`${m.nome}: ${e.message}`);
    }
    process.stdout.write(`\r${++feitos}/${lista.length} municípios`);
  }
}
await Promise.all([trabalhar(), trabalhar(), trabalhar(), trabalhar()]);
console.log("");

if (falhas.length) {
  console.error(`${falhas.length} falha(s). O arquivo NÃO foi alterado, para não mostrar um total incompleto.`);
  console.error(falhas.slice(0, 10).join("\n"));
  process.exit(1);
}
const antigo = await readFile(SAIDA, "utf8").catch(() => "");
if (antigo) await writeFile(new URL("../src/infodengue.anterior.json", import.meta.url), antigo);
await writeFile(SAIDA, JSON.stringify({ gerado: new Date().toISOString(), ano, municipios }, null, 1));
console.log("Pronto. Agora rode: npm run build");
