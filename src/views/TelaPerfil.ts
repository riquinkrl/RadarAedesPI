import { ACUMULADO, ANUAL, JULHO } from "../data";
import { icon, renderNumero } from "../components/ui";
import { esc, fmt } from "../utils/format";

function renderBarras(
  dados: Array<{ label: string; valor: number; cor?: string }>,
  maxVal: number
): string {
  return `<div class="grid items-end gap-2 sm:gap-4 h-64 pt-8 pb-2 border-b border-linha" style="grid-template-columns:repeat(${dados.length},minmax(0,1fr))">
    ${dados
      .map((d) => {
        const pct = Math.max(4, Math.round((d.valor / maxVal) * 100));
        const cor = d.cor || "var(--barra)";
        return `<div class="flex flex-col items-center justify-end h-full min-w-0">
          <span class="text-[11px] sm:text-xs font-bold tabular-nums mb-1">${fmt(d.valor)}</span>
          <div class="w-full max-w-[64px] rounded-t" style="height:${pct}%;background:${cor}"></div>
          <span class="text-xs font-semibold text-suave mt-2">${esc(d.label)}</span>
        </div>`;
      })
      .join("")}
  </div>`;
}

export function renderTelaPerfil(): string {
  const maxAcum = Math.max(...ACUMULADO.map((d) => d.casos));
  const maxAnual = Math.max(...ANUAL.map((d) => d.casos));

  return `<div class="space-y-6">
    <p role="note" class="flex items-center gap-3 rounded-xl border border-marca/40 bg-marca/10 px-4 py-3 text-sm">
      ${icon("calendar", 20, "shrink-0 text-marca")}
      <span><b>Dados consolidados até nov/dez de 2026.</b></span>
    </p>

    <section class="cartao p-5 min-w-0">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">2026: casos acumulados desde janeiro</h2>
      ${renderBarras(ACUMULADO.map((d) => ({ label: d.data, valor: d.casos })), maxAcum)}
      <p class="text-sm text-suave mt-3">Total até cada data; critérios variam.</p>
    </section>

    <section class="cartao p-5 min-w-0">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Sazonalidade</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
        ${renderNumero("Abr–Mai", "mais óbitos", "rgb(var(--risco))")}
        ${renderNumero("Maio", "pico de casos")}
        ${renderNumero("Jan–Mai", "período de alerta")}
      </div>
    </section>

    <section class="rounded-xl border-2 border-marca bg-marca/10 p-5 min-w-0">
      <h2 class="font-titulo text-xl font-extrabold text-tinta">Faixa mais atingida: 20 a 29 anos</h2>
      <p class="mt-1">Mais de 1.900 casos até maio/2026.</p>
      <p class="text-sm text-suave">Divisão completa no InfoDengue/Sesapi.</p>
    </section>

    <ul class="grid md:grid-cols-3 gap-5">
      <li class="cartao elevavel p-5 min-w-0">
        <p class="text-sm font-semibold text-suave">Sexo predominante</p>
        <p class="font-titulo text-3xl font-extrabold tabular-nums leading-9">Feminino</p>
        <p class="text-sm">54,6%: ${fmt(JULHO.feminino)} mulheres, ${fmt(JULHO.masculino)} homens</p>
      </li>
      <li class="cartao elevavel p-5 min-w-0">
        <p class="text-sm font-semibold text-suave">Gravidade (jul/2026)</p>
        <p class="font-titulo text-2xl font-extrabold tabular-nums leading-9">${JULHO.alarme} alarme · ${JULHO.graves} graves</p>
        <p class="text-sm">Letalidade: 0,08% geral · 2,55% graves*</p>
      </li>
      <li class="cartao elevavel p-5 min-w-0">
        <p class="text-sm font-semibold text-suave">2026 frente a 2025 (até a SE 17)</p>
        <p class="font-titulo text-3xl font-extrabold tabular-nums leading-9">135,5%</p>
        <p class="text-sm">do volume de 2025, com chikungunya</p>
      </li>
    </ul>

    <div class="grid lg:grid-cols-2 gap-5 items-start">
      <section class="cartao p-5 min-w-0">
        <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Alerta de sorotipos</h2>
        <p class="font-semibold mb-2">Circulação histórica</p>
        <div class="grid grid-cols-2 gap-3">
          ${renderNumero("64,5%", "DENV-1", "rgb(var(--marca))")}
          ${renderNumero("35,5%", "DENV-2")}
        </div>
        <div class="mt-4 bloco-alerta bloco-critico">
          <p class="font-titulo text-lg font-extrabold text-risco">2026: DENV-3 voltou</p>
          <p>Aumenta o risco de casos graves.</p>
        </div>
        <details class="mt-2">
          <summary>Por que isso importa</summary>
          <p class="text-suave">Quem não teve contato com o DENV-3 está suscetível a ele. Letalidade entre casos graves e com sinais de alarme: 2,55%.</p>
        </details>
      </section>

      <section class="cartao p-5 min-w-0">
        <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Casos por ano, 2020–2026</h2>
        <div class="grid grid-cols-2 gap-3 mb-3">
          ${renderNumero("69.792", "2020–2025")}
          ${renderNumero("19.913", "2026, parcial", "rgb(var(--marca))")}
        </div>
        ${renderBarras(
          ANUAL.map((d) => ({
            label: d.ano,
            valor: d.casos,
            cor: d.ano === "2022" ? "rgb(var(--risco))" : d.ano === "2026" ? "rgb(var(--marca))" : "var(--barra)",
          })),
          maxAnual
        )}
        <p class="flex flex-wrap gap-x-4 text-sm font-semibold mt-3 mb-2">
          <span><b class="text-risco">■</b> 2022: pico</span>
          <span><b class="text-marca">■</b> 2026: parcial</span>
        </p>
      </section>
    </div>
  </div>`;
}
