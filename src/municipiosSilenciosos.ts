// Municípios silenciosos: sem registro recente de casos (Sesapi, abril/2026).
//
// A contagem (93) foi divulgada pela Sesapi; a relação nominal não foi localizada.
// Para preencher, use os nomes iguais aos do mapa (geo.json), por exemplo:
//   { nome: "Nome do município", regiao: "Entre Rios" },
// "regiao" é opcional; o filtro por região aparece sozinho quando houver.
export interface MunicipioSilencioso {
  nome: string;
  regiao?: string;
}

export const municipiosSilenciosos: MunicipioSilencioso[] = [];
