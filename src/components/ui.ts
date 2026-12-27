import { NIVEL } from "../data";
import { esc } from "../utils/format";

export const BOTAO_TOPO =
  "flex items-center justify-center w-10 h-10 aspect-square shrink-0 rounded-full border border-white/70 text-[#FFFFFF] hover:bg-white/15";

export function icon(name: string, size = 20, cls = ""): string {
  const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"`;
  switch (name) {
    case "map":
      return `<svg ${s}><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>`;
    case "activity":
      return `<svg ${s}><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`;
    case "megaphone":
      return `<svg ${s}><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`;
    case "shield":
      return `<svg ${s}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`;
    case "sun":
      return `<svg ${s}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    case "moon":
      return `<svg ${s}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    case "user":
      return `<svg ${s}><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>`;
    case "search":
      return `<svg ${s}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    case "x":
      return `<svg ${s}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
    case "plus":
      return `<svg ${s}><path d="M5 12h14"/><path d="M12 5v14"/></svg>`;
    case "minus":
      return `<svg ${s}><path d="M5 12h14"/></svg>`;
    case "rotate":
      return `<svg ${s}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`;
    case "pin":
      return `<svg ${s}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`;
    case "trash":
      return `<svg ${s}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`;
    case "check":
      return `<svg ${s}><path d="M20 6 9 17l-5-5"/></svg>`;
    case "check-circle":
      return `<svg ${s}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
    case "calendar":
      return `<svg ${s}><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`;
    case "camera":
      return `<svg ${s}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;
    case "locate":
      return `<svg ${s}><line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/></svg>`;
    default:
      return "";
  }
}

export function chip(on: boolean): string {
  return (
    "inline-flex items-center justify-center min-h-[44px] rounded-[10px] border px-4 text-sm font-semibold " +
    (on
      ? "bg-solida text-white border-solida"
      : "bg-superficie text-tinta border-linha hover:border-tinta")
  );
}

export function renderKpi(k: string, v: string | number, s: string, cor?: string, acao?: { id: string; texto: string; rotulo: string }): string {
  const valStr = String(v);
  const sizeClass = valStr.length > 9 ? "text-2xl" : "text-4xl";
  const style = cor ? `style="color:${cor}"` : "";
  // Card clicável: o botão cobre o card e o indicativo fica ao lado do número, sem mudar a altura.
  const extra = acao
    ? `<span aria-hidden="true" class="absolute right-4 top-12 text-sm font-bold text-risco">${esc(acao.texto)}</span>
    <button type="button" id="${acao.id}" aria-haspopup="dialog" aria-label="${esc(acao.rotulo)}" class="absolute inset-0 w-full rounded-xl"></button>`
    : "";
  return `<li class="cartao p-5 min-w-0${acao ? " relative elevavel card-acao" : ""}">
    <p class="text-sm font-semibold text-suave">${esc(k)}</p>
    <p class="font-titulo font-extrabold tabular-nums leading-tight break-words ${sizeClass}" ${style}>${esc(valStr)}</p>
    <p class="text-sm mt-1">${esc(s)}</p>${extra}
  </li>`;
}

export function renderNumero(v: string | number, r: string, cor?: string): string {
  const style = cor ? `style="color:${cor}"` : "";
  return `<div class="rounded-xl bg-fundo p-3 min-w-0">
    <p class="font-titulo text-2xl font-extrabold tabular-nums leading-tight" ${style}>${esc(String(v))}</p>
    <p class="text-sm text-suave">${esc(r)}</p>
  </div>`;
}

export function renderSelo(nivel?: number, data?: string | null): string {
  const v = nivel ? NIVEL[nivel] : undefined;
  if (!v) {
    return `<span class="inline-flex items-center rounded-full border border-borda px-3 py-1 text-sm font-semibold text-suave">Sem classificação obtida</span>`;
  }
  const txtCls = v.escuro ? "text-[#0F172A]" : "text-white";
  const dt = data ? ` <span class="font-semibold">· ${esc(data)}</span>` : "";
  return `<span class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${txtCls}" style="background:${v.color}">${v.glyph} ${esc(v.label)}${dt}</span>`;
}
