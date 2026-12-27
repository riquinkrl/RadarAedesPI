import geoRaw from "../geo.json";
import { NIVEL, municipio } from "../data";
import { Relato, Selecao } from "../types";
import { icon } from "./ui";
import { enquadrar, limites, municipioElevado, popupRelato } from "./focoMapa";

interface GeoData {
  w: number;
  h: number;
  proj: { x0: number; x1: number; y0: number; y1: number; K: number; S: number };
  m: Array<[string, string, number, number]>;
}

const geo = geoRaw as unknown as GeoData;
export const CENTRO: Record<string, [number, number]> = {};
for (let i = 0; i < geo.m.length; i++) {
  const [n, , x, y] = geo.m[i];
  CENTRO[n] = [x, y];
}

export function municipioEm(lat: number, lon: number): string | null {
  const p = geo.proj;
  if (lon < p.x0 || lon > p.x1 || lat < p.y0 || lat > p.y1) return null;
  const x = (lon - p.x0) * p.K * p.S + 20;
  const y = (p.y1 - lat) * p.S + 20;
  let melhorNome = "";
  let melhorDist = Infinity;
  for (let i = 0; i < geo.m.length; i++) {
    const [n, , a, b] = geo.m[i];
    const d2 = (a - x) ** 2 + (b - y) ** 2;
    if (d2 < melhorDist) {
      melhorDist = d2;
      melhorNome = n;
    }
  }
  return melhorDist < 60 ** 2 ? melhorNome : null;
}

const FULL = { x: 0, y: 0, w: geo.w, h: geo.h };
const SHAPES = geo.m.map((m) => m[1]).join("");

export function renderMapa(
  destaque: string[],
  relatos: Relato[],
  sel: Selecao,
  heat: boolean,
  relevo: boolean
): string {
  // Com um relato ou município em foco, o mapa fica em 2D e só ele é elevado.
  const relato = sel?.tipo === "relato" ? relatos.find((r) => r.id === sel.id) : undefined;
  const nomeFoco = relato?.municipio ?? (sel?.tipo === "municipio" ? sel.nome : "");
  const contorno = geo.m.find((m) => m[0] === nomeFoco)?.[1];
  if (contorno) relevo = false;
  const base = relevo ? { x: 0, y: 105, w: geo.w, h: 765 } : FULL;
  let vb = { ...base };
  const PY = (y: number) => (relevo ? y * 0.7 + 150 : y);
  const chao = relevo ? 'transform="translate(0,150) scale(1,.7)"' : "";

  if (contorno) {
    const [cx, cy] = relato ? [relato.x, relato.y] : CENTRO[nomeFoco];
    vb = enquadrar(limites(contorno), cx, cy);
  }
  const k = vb.w / base.w;
  const alvo = 22 * Math.max(vb.w / 600, vb.h / 600);

  const comDado: Array<[string, NonNullable<ReturnType<typeof municipio>>]> = [];
  const cores: Record<string, string> = {};
  const alt: Record<string, number> = {};
  for (let i = 0; i < geo.m.length; i++) {
    const n = geo.m[i][0];
    const d = municipio(n);
    if (d) {
      comDado.push([n, d]);
      cores[n] = d.nivel ? NIVEL[d.nivel].color : "#56739F";
      alt[n] = relevo ? (d.nivel ? d.nivel * 11 : 8) : 0;
    }
  }

  const ladoSvg = relevo
    ? `<g aria-hidden="true" fill="var(--lado)">${[18, 15, 12, 9, 6, 3]
        .map((o) => `<path d="${SHAPES}" transform="translate(0,${150 + o}) scale(1,.7)"/>`)
        .join("")}</g>`
    : "";

  const pathsSvg = geo.m
    .map(([n, d]) => {
      const fill = cores[n] || "var(--mapa)";
      const op = cores[n] ? ".28" : "1";
      return `<path data-mun="${n}" d="${d}" fill="${fill}" fill-opacity="${op}" stroke="rgb(var(--superficie))" stroke-width="${1.1 * k}" class="cursor-pointer"/>`;
    })
    .join("");

  const heatSvg = heat
    ? `<g clip-path="url(#pi)" pointer-events="none">
        ${comDado.filter(([, d]) => d.casos > 0).map(([n, d]) => `<circle cx="${CENTRO[n][0]}" cy="${CENTRO[n][1]}" r="${28 + Math.sqrt(d.casos) * 1.45}" fill="url(#calor)"/>`).join("")}
        ${relatos.map((r) => `<circle cx="${r.x}" cy="${r.y}" r="48" fill="url(#calor)"/>`).join("")}
      </g>`
    : "";

  const erguidosSvg = relevo
    ? geo.m
        .filter(([n]) => Boolean(cores[n]))
        .sort((a, b) => a[3] - b[3])
        .map(([n, d]) => {
          const h = alt[n];
          const camadas = Array.from(
            { length: Math.ceil(h / 3) },
            (_, i) => `<path d="${d}" transform="translate(0,${150 - i * 3}) scale(1,.7)"/>`
          ).join("");
          return `<g data-mun="${n}" class="cursor-pointer">
            <g style="filter:brightness(.6)" fill="${cores[n]}">${camadas}</g>
            <path d="${d}" transform="translate(0,${150 - h}) scale(1,.7)" fill="${cores[n]}" stroke="rgb(var(--superficie))" stroke-width="${1.4 * k}"/>
          </g>`;
        })
        .join("")
    : "";

  const marcadosSvg = (contorno ? [] : destaque)
    .filter((n) => Boolean(CENTRO[n]))
    .map((n) => `<circle cx="${CENTRO[n][0]}" cy="${PY(CENTRO[n][1]) - (alt[n] || 0)}" r="${26 * Math.max(k, 0.35)}" fill="none" stroke="rgb(var(--tinta))" stroke-width="${4 * k}" pointer-events="none"/>`)
    .join("");

  // Marcadores só nos municípios com mais casos; os demais aparecem pela cor.
  const principais = [...comDado].sort((a, b) => b[1].casos - a[1].casos).slice(0, 8).map((x) => x[0]);
  const pinos = (contorno ? (relato ? [] : [nomeFoco]) : principais)
    .filter((n) => Boolean(CENTRO[n]))
    .map((n) => {
      const d = municipio(n);
      const v = d?.nivel ? NIVEL[d.nivel] : null;
      const [x, y] = CENTRO[n];
      const r = 15 * (contorno ? k : 1);
      return `<g data-mun="${n}" transform="translate(${x},${PY(y) - (alt[n] || 0)})" class="cursor-pointer marcador" tabindex="0" role="button" aria-label="${n}: ${v ? v.label : "sem classificação"}">
        <circle r="${alvo}" fill="transparent"/>
        <circle r="${r}" fill="${v ? v.color : "#56739F"}" stroke="#fff" stroke-width="${2.5 * k}"/>
        <text text-anchor="middle" dy=".36em" font-size="${r * 1.1}" font-weight="800" fill="${v?.escuro ? "#0F172A" : "#fff"}">${v ? v.glyph : "•"}</text>
        <text ${contorno ? "display=\"none\"" : ""} y="${r + 23 * k}" text-anchor="middle" font-size="23" font-weight="700" fill="rgb(var(--tinta))" stroke="rgb(var(--superficie))" stroke-width="${4 * k}" paint-order="stroke">${n}</text>
      </g>`;
    })
    .join("");

  const relatosSvg = relatos
    .map((r) => {
      const emFoco = r.id === relato?.id;
      const sc = contorno ? k * (emFoco ? 1.7 : 1) : 1;
      return `<g data-relato="${r.id}" transform="translate(${r.x},${PY(r.y) - (alt[r.municipio] || 0) - (contorno && r.municipio === nomeFoco ? 16 * k : 0)}) scale(${sc})" class="cursor-pointer marcador" tabindex="0" role="button" aria-label="Relato em ${r.municipio}">
        <circle r="${alvo / sc}" fill="transparent"/>
        ${emFoco ? `<circle class="pulso" r="19" fill="none" stroke="rgb(var(--tinta))" stroke-width="3"/>` : ""}
        <rect x="-9" y="-9" width="18" height="18" transform="rotate(45)" fill="${emFoco ? "#FFFFFF" : "#8B0000"}" stroke="${emFoco ? "#8B0000" : "#fff"}" stroke-width="3"/>
      </g>`;
    })
    .join("");

  return `<div class="relative">
    <svg id="mapa-svg" data-chave="${relato ? "relato:" + relato.id : contorno ? "mun:" + nomeFoco : "estado:" + relevo}" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" class="block w-full h-[62vh] min-h-[420px] max-h-[760px] select-none" role="group" aria-label="Mapa dos municípios do Piauí">
      <defs>
        <clipPath id="pi"><path d="${SHAPES}"/></clipPath>
        <radialGradient id="calor">
          <stop offset="0%" stop-color="#BE123C" stop-opacity=".75"/>
          <stop offset="55%" stop-color="#D97706" stop-opacity=".3"/>
          <stop offset="100%" stop-color="#FCD34D" stop-opacity="0"/>
        </radialGradient>
      </defs>
      ${ladoSvg}
      <g ${chao}>${pathsSvg}${heatSvg}<path d="${SHAPES}" fill="none" stroke="rgb(var(--borda))" stroke-width="${0.35 * k}" pointer-events="none"/></g>
      ${erguidosSvg}
      ${contorno ? municipioElevado(nomeFoco, contorno, k) : ""}
      ${marcadosSvg}
      ${pinos}
      ${relatosSvg}
    </svg>
    <div class="vidro absolute right-3 top-3 flex flex-col gap-1 p-1 rounded-xl">
      <button id="zoom-in" title="Aproximar" aria-label="Aproximar" class="grid place-items-center w-11 h-11 rounded-[10px] text-tinta hover:bg-fundo">${icon("plus", 18)}</button>
      <button id="zoom-out" title="Afastar" aria-label="Afastar" class="grid place-items-center w-11 h-11 rounded-[10px] text-tinta hover:bg-fundo">${icon("minus", 18)}</button>
      <button id="zoom-reset" title="Ver o estado todo" aria-label="Ver o estado todo" class="grid place-items-center w-11 h-11 rounded-[10px] text-tinta hover:bg-fundo">${icon("rotate", 18)}</button>
    </div>
    ${relato ? popupRelato(relato, { x: relato.x, y: contorno ? limites(contorno).y + limites(contorno).h : relato.y }) : ""}
    ${contorno ? `<button type="button" id="voltar-geral" class="vidro absolute left-3 bottom-3 min-h-[44px] rounded-xl px-4 text-sm font-bold text-tinta">← Voltar à visão geral do Piauí</button>` : ""}
    <div class="vidro absolute left-3 bottom-3 flex gap-1 p-1 rounded-xl ${contorno ? "hidden" : ""}" role="group" aria-label="Modo do mapa">
      <button data-relevo="false" aria-pressed="${!relevo}" class="min-h-[44px] rounded-[10px] px-4 text-sm font-bold ${!relevo ? "bg-solida text-white" : "text-tinta"}">2D</button>
      <button data-relevo="true" aria-pressed="${relevo}" class="min-h-[44px] rounded-[10px] px-4 text-sm font-bold ${relevo ? "bg-solida text-white" : "text-tinta"}">Relevo</button>
    </div>
    <div id="mapa-hover" class="vidro absolute left-3 top-3 rounded-lg text-sm font-bold px-3 py-1.5 pointer-events-none hidden"></div>
  </div>`;
}
