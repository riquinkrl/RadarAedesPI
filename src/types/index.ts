export type AbaId = "mapa" | "perfil" | "reportar" | "alertas";
export type Tema = "light" | "dark";

export type Selecao =
  | { tipo: "municipio"; nome: string }
  | { tipo: "regiao"; id: string }
  | { tipo: "relato"; id: number }
  | null;

export interface NivelInfo {
  label: string;
  color: string;
  glyph: string;
  escuro?: boolean;
}

export interface DadosMunicipio {
  casos: number;
  confirmados?: number;
  minimo?: boolean;
  pico?: number;
  picoSE?: string | number;
  data: string;
  fonte: string;
  nivel?: number;
  nivelData?: string;
}

export interface RegiaoSaude {
  id: string;
  nome: string;
  casos: number;
  data: string;
  base: number; // total estadual na mesma data, para calcular a participação
  destaque: string[];
}

export interface Relato {
  id: number;
  municipio: string;
  local: string;
  tipo: string;
  desc: string;
  foto: string | null;
  x: number;
  y: number;
  data: string;
}

export interface AppState {
  aba: AbaId;
  sel: Selecao;
  inicial: string;
  relatos: Relato[];
  heat: boolean;
  relevo: boolean;
  secAlertas: "alertas" | "vacina" | "casa" | "sintomas";
}
