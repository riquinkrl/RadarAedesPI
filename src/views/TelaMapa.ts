import { ESTADO, INTENSIFICADA, NIVEL, REGIOES, TEM_INFODENGUE, TOTAL_INFODENGUE, municipio } from "../data";
import { AppState } from "../types";
import { renderMapa } from "../components/Mapa";
import { botoesCompartilhar } from "../components/compartilhar";
import { municipiosAltoRisco } from "../altoRisco";
import { municipiosSilenciosos } from "../municipiosSilenciosos";
import { load } from "../utils/storage";
import { renderModaisMunicipios } from "../components/modalMunicipios";
import { chip, icon, renderKpi, renderSelo } from "../components/ui";
import { LOCAIS, casosTxt, esc, fmt } from "../utils/format";

function renderPainel(state: AppState): string {
  const { sel, relatos } = state;
  if (sel?.tipo === "relato") {
    const r = relatos.find((x) => x.id === sel.id);
    if (!r) return "";
    return `<section class="cartao p-5 min-w-0 relative entrada bloco-relato">
      <button data-fechar-painel="1" aria-label="Fechar painel" class="absolute right-2 top-2 grid place-items-center w-11 h-11 rounded-[10px] hover:bg-fundo">${icon("x", 20)}</button>
      <span class="inline-block rounded px-2 py-1 text-sm font-bold text-white bg-solida mb-3">◆ Relato cidadão, não verificado</span>
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">${esc(r.tipo)}</h2>
      <p class="font-semibold">${esc(r.municipio)}</p>
      <p class="text-suave mb-3">${esc(r.local)} · ${esc(r.data)}</p>
      ${r.desc ? `<p class="mb-3 break-words">${esc(r.desc)}</p>` : ""}
      ${r.foto ? `<img src="${r.foto}" alt="Foto do foco relatado" class="rounded-md mb-3" />` : ""}
      <div class="mb-1">${botoesCompartilhar(r)}</div>
      <button data-remover-relato="${r.id}" class="inline-flex items-center gap-2 min-h-[44px] rounded-[10px] text-sm font-semibold text-risco">${icon("trash", 16)}Remover relato</button>
    </section>`;
  }

  if (sel?.tipo === "municipio") {
    const d = municipio(sel.nome);
    const n = relatos.filter((r) => r.municipio === sel.nome).length;
    const linhas: Array<[string, string]> = [];
    if (d) {
      linhas.push(["Casos", casosTxt(d)]);
      if (d.confirmados) linhas.push(["Confirmados", fmt(d.confirmados)]);
      if (d.pico != null) linhas.push(["Pico semanal", `${fmt(d.pico)} (SE ${d.picoSE})`]);
      linhas.push(["Data", d.data]);
      linhas.push(["Fonte", d.fonte]);
    }
    return `<section class="cartao p-5 min-w-0 entrada">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Sobre ${esc(sel.nome)}</h2>
      ${
        d
          ? `<dl class="divide-y divide-linha border-y border-linha mb-4">${linhas
              .map(([k, v]) => `<div class="flex justify-between gap-4 py-2.5"><dt class="text-suave">${esc(k)}</dt><dd class="font-bold text-right tabular-nums">${esc(v)}</dd></div>`)
              .join("")}</dl>`
          : `<p class="mb-4">Não obtivemos número público deste município. Consulte o painel do InfoDengue, no rodapé.</p>`
      }
      ${INTENSIFICADA.includes(sel.nome) ? `<p class="bloco-alerta mb-4">Município com ação intensificada da Sesapi em 2026.</p>` : ""}
      <p class="text-suave mb-3">${n} relato(s) cidadão(s) neste navegador.</p>
      <button data-reportar-aqui="${esc(sel.nome)}" class="${chip(true)}">Reportar foco aqui</button>
    </section>`;
  }

  const top = LOCAIS.map((n) => ({ n, d: municipio(n) }))
    .filter((x) => x.d !== null)
    .sort((a, b) => (b.d?.casos || 0) - (a.d?.casos || 0))
    .slice(0, 8);

  return `<section class="cartao p-5 min-w-0">
    <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Municípios com número de casos</h2>
    <ul class="divide-y divide-linha">
      ${top
        .map(({ n, d }) => {
          const cor = d?.nivel ? NIVEL[d.nivel].color : "#56739F";
          return `<li><button data-sel-mun="${esc(n)}" class="w-full flex items-center gap-3 py-2.5 text-left hover:underline">
            <span class="w-3 h-3 rounded-full shrink-0" style="background:${cor}"></span>
            <span class="font-semibold">${esc(n)}</span>
            <span class="ml-auto font-bold tabular-nums">${casosTxt(d)}</span>
          </button></li>`;
        })
        .join("")}
    </ul>
    <p class="text-xs text-suave mt-2">As datas variam por município. Toque para ver.</p>
  </section>`;
}

export function renderTelaMapa(state: AppState): string {
  const { sel, relatos, heat, relevo } = state;
  const reg = sel?.tipo === "regiao" ? REGIOES.find((r) => r.id === sel.id) || null : null;
  const mun = sel?.tipo === "municipio" ? sel.nome : null;
  const d = mun ? municipio(mun) : null;
  const total = TEM_INFODENGUE
    ? { v: fmt(TOTAL_INFODENGUE), s: "notificados, InfoDengue" }
    : { v: fmt(ESTADO.notificados), s: "notificados até 16/11 (Sesapi)" };

  const nomeSel = mun || reg?.nome || "Piauí (estado completo)";
  const kpis = mun
    ? [
        renderKpi("Casos em " + mun, casosTxt(d), d ? "até " + d.data : "nenhum número público obtido"),
        renderKpi("Total no Piauí", total.v, total.s),
        renderKpi("Nível de alerta", d?.nivel ? NIVEL[d.nivel].label : "Sem dado", d?.nivel ? "InfoDengue, " + d.nivelData : "ver painel do InfoDengue"),
      ].join("")
    : reg
    ? [
        renderKpi("Casos na região", fmt(reg.casos), "casos prováveis, " + reg.data),
        renderKpi("Total no Piauí", total.v, total.s),
        renderKpi("Parte do estado", ((reg.casos / reg.base) * 100).toFixed(1).replace(".", ",") + "%", `de ${fmt(reg.base)} casos prováveis`),
      ].join("")
    : [
        renderKpi("Casos em 2026", total.v, total.s),
        renderKpi("Óbitos confirmados", ESTADO.obitos, `Em 2025: ${ESTADO.obitos2025} · ${ESTADO.investigacao} em investigação`, "rgb(var(--risco))"),
        renderKpi("Municípios em alto risco", ESTADO.altoRisco, "12,5% do estado (LIRAa/LIA)", "rgb(var(--risco))", municipiosAltoRisco.length === 0 ? undefined : { id: "abrir-risco", texto: "Ver lista →", rotulo: `Ver lista dos ${ESTADO.altoRisco} municípios em alto risco` }),
        renderKpi("Municípios silenciosos", ESTADO.silenciosos, "41,5% · possível subnotificação", undefined, municipiosSilenciosos.length === 0 ? undefined : { id: "abrir-silenciosos", texto: "Ver lista →", rotulo: `Ver lista dos ${ESTADO.silenciosos} municípios silenciosos` }),
      ].join("");

  const optsReg = REGIOES.map((r) => `<option value="regiao:${r.id}" ${reg?.id === r.id ? "selected" : ""}>${esc(r.nome)}</option>`).join("");
  const optsMun = LOCAIS.map((n) => `<option value="municipio:${esc(n)}" ${mun === n ? "selected" : ""}>${esc(n)}</option>`).join("");

  return `<div class="space-y-6">
    <div class="w-full md:max-w-md">
      <label for="filtro-local" class="block text-sm font-bold mb-1">Onde você quer ver os dados?</label>
      <div class="flex gap-2">
        <select id="filtro-local" class="campo">
          <option value="" ${!mun && !reg ? "selected" : ""}>Piauí (estado completo)</option>
          <optgroup label="Regiões de Saúde">${optsReg}</optgroup>
          <optgroup label="Municípios">${optsMun}</optgroup>
        </select>
        ${mun || reg ? `<button id="limpar-filtro" type="button" aria-label="Limpar filtro" class="grid place-items-center w-11 h-11 shrink-0 rounded-[10px] border border-borda bg-superficie hover:bg-fundo">${icon("x", 18)}</button>` : ""}
      </div>
      ${
        mun
          ? `<button type="button" id="meu-mun" aria-pressed="${load("ra-meu-mun", "") === mun}" class="inline-flex items-center min-h-[44px] rounded-[10px] text-sm font-semibold text-marca">${load("ra-meu-mun", "") === mun ? "★ Meu município (remover)" : "☆ Definir como meu município"}</button>`
          : ""
      }
    </div>

    <section aria-live="polite">
      <div class="flex flex-wrap items-center gap-3 mb-3">
        <h2 class="font-titulo text-3xl font-extrabold">${esc(nomeSel.replace(" (estado completo)", ""))}</h2>
        ${mun ? renderSelo(d?.nivel, d?.nivel ? d.nivelData : null) : ""}
      </div>
      ${!mun && !reg ? `<p class="text-sm text-suave -mt-2 mb-3">Incidência: ${ESTADO.incidencia} por 100 mil hab. (SE 01–49)</p>` : ""}
      <ul class="grid sm:grid-cols-2 ${!mun && !reg ? "xl:grid-cols-4" : "lg:grid-cols-3"} gap-4">${kpis}</ul>
    </section>

    <div class="grid lg:grid-cols-[minmax(0,1fr)_370px] gap-6 items-start">
      <section class="cartao p-2 min-w-0">
        ${renderMapa(reg ? reg.destaque : mun ? [mun] : [], relatos, sel, heat, relevo)}
        <div class="px-3 pt-3">
          <ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            ${Object.values(NIVEL).map((v) => `<li class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full" style="background:${v.color}"></span>${esc(v.label)}</li>`).join("")}
            <li class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-[#56739F]"></span>Só número de casos</li>
            <li>◆ relato cidadão</li>
          </ul>
          <label class="flex items-center gap-2 min-h-[44px] text-sm font-semibold cursor-pointer">
            <input id="f-heat" type="checkbox" ${heat ? "checked" : ""} />
            Camada de calor
          </label>
        </div>
      </section>
      <div id="painel" class="space-y-4">${renderPainel(state)}</div>
    </div>
    ${!mun && !reg ? renderModaisMunicipios() : ""}
  </div>`;
}
