import INFO_RAW from "./infodengue.json";
import { DadosMunicipio, NivelInfo, RegiaoSaude } from "./types";

interface InfoEntry {
  casos: number;
  pico?: number;
  picoSE?: string | number;
  nivel?: number;
  se?: string | number;
}

const INFO = INFO_RAW as { municipios: Record<string, InfoEntry> };

export const NIVEL: Record<number, NivelInfo> = {
  1: { label: "Baixo risco", color: "#15803D", glyph: "✓" },
  2: { label: "Atenção", color: "#FACC15", glyph: "!", escuro: true },
  3: { label: "Transmissão", color: "#C2410C", glyph: "▲" },
  4: { label: "Epidemia", color: "#BE123C", glyph: "‼" },
};

export const ESTADO = {
  confirmados: 10429,
  obitos: 15,
  investigacao: 5,
  data: "24/08/2026",
  notificados: 19913,
  dataNotificados: "16/11/2026",
  incidencia: "580,9",
  obitos2025: 11,
  silenciosos: 93,
  altoRisco: 28,
};

// Recorte de julho/2026.
export const JULHO = { provaveis: 14476, alarme: 405, graves: 26, feminino: 7890, masculino: 6560 };

const MAIO = "início de maio/2026";
const AGO = "24/08/2026";
const SESAPI = "Sesapi (painel), via imprensa";
const INFOD = "InfoDengue, via Portal O Dia";

export const BOLETIM: Record<string, DadosMunicipio> = {
  "Teresina": { casos: 7364, confirmados: 4678, data: AGO, fonte: SESAPI, nivel: 2, nivelData: MAIO },
  "São Raimundo Nonato": { casos: 860, confirmados: 502, data: AGO, fonte: SESAPI, nivel: 4, nivelData: MAIO },
  "Parnaíba": { casos: 332, confirmados: 222, data: "24/07/2026", fonte: SESAPI },
  "Simplício Mendes": { casos: 480, minimo: true, data: MAIO, fonte: INFOD },
  "Oeiras": { casos: 95, data: MAIO, fonte: INFOD, nivel: 3, nivelData: MAIO },
  "Esperantina": { casos: 87, data: AGO, fonte: SESAPI },
};

export const CAPIVARA: string[] = [
  "São Raimundo Nonato", "Jurema", "Anísio de Abreu", "São Braz do Piauí",
  "Bonfim do Piauí", "Dom Inocêncio", "Coronel José Dias", "Fartura do Piauí", "Dirceu Arcoverde"
];

export const INTENSIFICADA: string[] = [
  ...CAPIVARA, "São Pedro do Piauí", "Simplício Mendes", "Sebastião Leal", "Antônio Almeida"
];

export const REGIOES: RegiaoSaude[] = [
  { id: "entrerios", nome: "Entre Rios", casos: 7305, data: "jul/2026", base: 14476, destaque: ["Teresina"] },
  { id: "capivara", nome: "Serra da Capivara", casos: 2410, data: "jul/2026", base: 14476, destaque: CAPIVARA },
  { id: "itaueiras", nome: "Vale dos Rios Piauí e Itaueiras", casos: 1104, data: AGO, base: 16966, destaque: [] },
];

function chave(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const infoMap: Record<string, InfoEntry> = {};
const infoKeys = Object.keys(INFO.municipios || {});
for (let i = 0; i < infoKeys.length; i++) {
  const k = infoKeys[i];
  infoMap[chave(k)] = INFO.municipios[k];
}

export const TEM_INFODENGUE = Object.keys(infoMap).length > 0;
export const TOTAL_INFODENGUE = Object.values(infoMap).reduce((s, v) => s + v.casos, 0);

export function municipio(nome: string): DadosMunicipio | null {
  const i = infoMap[chave(nome)];
  const b = BOLETIM[nome];
  if (i) {
    return {
      casos: i.casos,
      pico: i.pico,
      picoSE: i.picoSE,
      nivel: i.nivel,
      nivelData: "SE " + i.se,
      data: "SE " + i.se,
      fonte: "InfoDengue (API)",
    };
  }
  return b || null;
}

export const ACUMULADO = [
  { data: "21/02", casos: 1895 },
  { data: "10/04", casos: 4202 },
  { data: "maio", casos: 8237 },
  { data: "13/07", casos: 14476 },
  { data: "24/08", casos: 16966 },
  { data: "16/11", casos: 19913 },
];

export const ANUAL = [
  { ano: "2020", casos: 2234 },
  { ano: "2021", casos: 3996 },
  { ano: "2022", casos: 31602 },
  { ano: "2023", casos: 7580 },
  { ano: "2024", casos: 15103 },
  { ano: "2025", casos: 9277 },
  { ano: "2026", casos: 19913 },
];

export const TIPOS = [
  "Água parada", "Caixa d'água", "Pneu/Entulho", "Terreno baldio", "Calhas/Ralos", "Outro"
];
