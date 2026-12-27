// Municípios em alto risco (IIP ≥ 4%) no LIRAa/LIA de abril/2026.
//
// A contagem (28) foi divulgada pela Sesapi; a relação nominal não foi localizada.
// Para preencher, use os nomes iguais aos do mapa (geo.json), por exemplo:
//   { nome: "Nome do município", iip: 4.6, regiao: "Entre Rios" },
// "iip" e "regiao" são opcionais; o filtro por região aparece sozinho quando houver "regiao".
export interface MunicipioAltoRisco {
  nome: string;
  iip?: number; // Índice de Infestação Predial, em %
  regiao?: string; // macrorregião ou polo
}

export const municipiosAltoRisco: MunicipioAltoRisco[] = [];
