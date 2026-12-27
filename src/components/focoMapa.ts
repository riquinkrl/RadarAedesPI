// Foco geográfico: contorno elevado, zoom animado, popup do relato e controles de zoom.
import { Relato } from "../types";
import { esc } from "../utils/format";
import { icon } from "./ui";

export interface Caixa { x: number; y: number; w: number; h: number }

// Os contornos do geo.json usam só comandos absolutos M/L/Z.
export function limites(d: string): Caixa {
  const n = (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) {
    x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
    y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Enquadramento quadrado em torno do ponto, com folga para ver os vizinhos. */
export function enquadrar(b: Caixa, cx: number, cy: number): Caixa {
  const s = Math.min(520, Math.max(130, Math.max(b.w, b.h) * 2.6));
  return { x: cx - s / 2, y: cy - s / 2, w: s, h: s };
}

export function municipioElevado(nome: string, d: string, k: number): string {
  const b = limites(d);
  const alt = 16 * k;
  const paredes = [0, 0.25, 0.5, 0.75]
    .map((f) => `<path d="${d}" transform="translate(0,${-alt * f})" fill="var(--foco-lado)"/>`)
    .join("");
  return `<g data-mun="${esc(nome)}" data-foco="${esc(nome)}" style="filter:drop-shadow(0 ${9 * k}px ${8 * k}px rgba(0,0,0,.55))">
    ${paredes}
    <path d="${d}" transform="translate(0,${-alt})" fill="var(--foco)" stroke="var(--foco-borda)" stroke-width="${4.5 * k}" stroke-linejoin="round"/>
  </g>
  <text x="${b.x + b.w / 2}" y="${b.y - alt - 10 * k}" text-anchor="middle" font-size="${24 * k}" font-weight="800" fill="rgb(var(--tinta))" stroke="rgb(var(--superficie))" stroke-width="${5 * k}" paint-order="stroke" pointer-events="none">${esc(nome)}</text>`;
}

export function popupRelato(r: Relato, ancora: { x: number; y: number }): string {
  return `<div id="popup-relato" data-x="${ancora.x}" data-y="${ancora.y}" role="status" class="cartao hidden absolute z-10 w-60 p-3 pr-10 text-sm text-tinta">
    <button type="button" id="fechar-popup" aria-label="Fechar aviso" class="absolute right-0 top-0 grid place-items-center w-10 h-10 rounded-[10px]">${icon("x", 16)}</button>
    <p class="font-extrabold">◆ ${esc(r.tipo)}</p>
    <p class="break-words">${esc(r.local)}, ${esc(r.municipio)}</p>
    <p class="text-suave">${esc(r.data)} · posição aproximada</p>
  </div>`;
}

const caixaDe = (s: string): Caixa => {
  const [x, y, w, h] = s.split(" ").map(Number);
  return { x, y, w, h };
};
const aplicar = (svg: SVGSVGElement, c: Caixa) => svg.setAttribute("viewBox", `${c.x} ${c.y} ${c.w} ${c.h}`);

function posicionarPopup(svg: SVGSVGElement): void {
  const p = document.getElementById("popup-relato");
  const m = svg.getScreenCTM();
  if (!p || !m || p.dataset.fechado) return;
  const pt = new DOMPoint(Number(p.dataset.x), Number(p.dataset.y)).matrixTransform(m);
  const area = svg.getBoundingClientRect();
  p.classList.remove("hidden");
  const x = Math.max(8, Math.min(area.width - p.offsetWidth - 8, pt.x - area.left - p.offsetWidth / 2));
  const y = Math.max(8, Math.min(area.height - p.offsetHeight - 8, pt.y - area.top + 12));
  p.style.left = x + "px";
  p.style.top = y + "px";
}

function voar(svg: SVGSVGElement, de: Caixa, para: Caixa, fim: () => void): void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { aplicar(svg, para); fim(); return; }
  const t0 = performance.now();
  aplicar(svg, de);
  const passo = (t: number) => {
    if (!svg.isConnected) return; // a tela foi redesenhada
    const u = Math.min(1, (t - t0) / 900);
    const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    aplicar(svg, {
      x: de.x + (para.x - de.x) * e, y: de.y + (para.y - de.y) * e,
      w: de.w + (para.w - de.w) * e, h: de.h + (para.h - de.h) * e,
    });
    if (u < 1) requestAnimationFrame(passo);
    else fim();
  };
  requestAnimationFrame(passo);
}

// Última vista exibida, para animar a partir dela e preservar o zoom entre redesenhos.
let vista: { chave: string; vb: Caixa } | null = null;
export const esquecerVista = () => { vista = null; };

export function ativarMapa(aoVoltar: () => void): void {
  const svg = document.getElementById("mapa-svg") as unknown as SVGSVGElement | null;
  if (!svg) return;
  const chave = svg.dataset.chave || "";
  const alvo = caixaDe(svg.getAttribute("viewBox") || "0 0 694 1000");
  const anterior = vista;

  if (anterior && anterior.chave === chave) {
    aplicar(svg, anterior.vb);
    posicionarPopup(svg);
  } else {
    vista = { chave, vb: alvo };
    if (chave.startsWith("relato:")) svg.scrollIntoView({ block: "center" });
    voar(svg, anterior ? anterior.vb : { x: 0, y: 0, w: 694, h: 1000 }, alvo, () => posicionarPopup(svg));
  }

  const zoom = (f: number) => {
    const c = vista!.vb;
    const w = Math.max(60, Math.min(830, c.w * f));
    const r = w / c.w;
    vista!.vb = { x: c.x + (c.w - w) / 2, y: c.y + (c.h - c.h * r) / 2, w, h: c.h * r };
    aplicar(svg, vista!.vb);
    posicionarPopup(svg);
  };
  document.getElementById("zoom-in")?.addEventListener("click", () => zoom(0.7));
  document.getElementById("zoom-out")?.addEventListener("click", () => zoom(1 / 0.7));
  document.getElementById("zoom-reset")?.addEventListener("click", () => { if (chave.startsWith("estado")) vista = null; aoVoltar(); });
  document.getElementById("voltar-geral")?.addEventListener("click", aoVoltar);
  document.getElementById("fechar-popup")?.addEventListener("click", () => {
    const p = document.getElementById("popup-relato");
    if (p) { p.dataset.fechado = "1"; p.classList.add("hidden"); }
  });
}
