import geoRaw from "../geo.json";
import { DadosMunicipio } from "../types";

interface GeoData {
  w: number;
  h: number;
  proj: { x0: number; x1: number; y0: number; y1: number; K: number; S: number };
  m: Array<[string, string, number, number]>;
}

const geo = geoRaw as unknown as GeoData;
export const NOMES: string[] = geo.m.map((m) => m[0]).sort((a, b) => a.localeCompare(b, "pt-BR"));
export const NAZARIA = "Nazária";
export const LOCAIS: string[] = [...NOMES, NAZARIA].sort((a, b) => a.localeCompare(b, "pt-BR"));

export function fmt(n: number): string {
  return n.toLocaleString("pt-BR");
}

export function sem(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function casosTxt(d: DadosMunicipio | null): string {
  return d ? fmt(d.casos) + (d.minimo ? "+" : "") : "Sem dado";
}

export function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
