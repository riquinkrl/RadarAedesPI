import { chip, renderNumero } from "../components/ui";
import { load } from "../utils/storage";
import { esc } from "../utils/format";

export const PREVENCAO = [
  "Eliminar água parada em recipientes",
  "Manter caixas d'água e tonéis bem tampados",
  "Limpar calhas e ralos",
  "Colocar areia nos pratos de plantas",
  "Guardar pneus em local coberto",
  "Descartar garrafas e lixo corretamente",
];

export function renderTelaAlertas(sec: "alertas" | "vacina" | "casa" | "sintomas"): string {
  const feito = load<string[]>("ra-check", []);
  const alvo = new Date(2027, 0, 1);
  const dias = Math.ceil((alvo.getTime() - Date.now()) / 864e5);

  const tabs = [
    ["alertas", "Alertas"],
    ["vacina", "Vacinação"],
    ["casa", "Prevenção"],
    ["sintomas", "Sintomas"],
  ] as const;

  let conteudo = "";
  if (sec === "alertas") {
    conteudo = `<section class="cartao p-5 min-w-0">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Alertas epidemiológicos</h2>
      <ul class="space-y-3">
        <li class="bloco-alerta">
          <p class="font-bold">Ação intensificada na Serra da Capivara</p>
          <p>São Raimundo Nonato e mais 8 municípios atendidos pela Sesapi em 2026.</p>
          <button data-ir-regiao="capivara" class="min-h-[44px] rounded-[10px] text-marca font-semibold underline">Ver no mapa</button>
        </li>
        <li class="bloco-alerta">
          <p class="font-bold">${dias > 0 ? `Faltam ${dias} dias para o período crítico de 2027` : "Período crítico: janeiro a maio"}</p>
          <p>Eliminar criadouros antes das chuvas. O pico histórico é em maio. O Ministério da Saúde alerta para possível alta em 2026/2027, com previsão de El Niño forte.</p>
        </li>
        <li class="bloco-alerta">
          <p class="font-bold">93 municípios silenciosos (41,5%)</p>
          <p>Sem registro recente não significa sem dengue. Gestores: revisem a notificação e a busca ativa.</p>
        </li>
        <li class="bloco-alerta">
          <p class="font-bold">DENV-3 reintroduzido e em circulação em 2026</p>
          <p>Atenção redobrada aos sinais de alarme.</p>
        </li>
      </ul>
    </section>`;
  } else if (sec === "vacina") {
    conteudo = `<section class="cartao p-5 min-w-0">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Vacinação contra a dengue</h2>
      <div class="grid sm:grid-cols-3 gap-3 mb-3">
        ${renderNumero("10–14", "anos: público prioritário", "rgb(var(--marca))")}
        ${renderNumero("2 doses", "intervalo de 3 meses")}
        ${renderNumero("224", "municípios")}
      </div>
      <p>Leve a caderneta a uma Unidade Básica de Saúde (UBS).</p>
      <details><summary>Testes rápidos e outros grupos</summary>
        <p class="text-suave">Consulte a UBS sobre a oferta de testes rápidos no seu município. Outros grupos têm regras próprias de vacinação.</p>
      </details>
    </section>`;
  } else if (sec === "casa") {
    const pct = Math.round((feito.length / PREVENCAO.length) * 100);
    conteudo = `<section class="bloco-dica">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Checklist da sua casa</h2>
      <p class="font-semibold mb-2" aria-live="polite">${feito.length} de ${PREVENCAO.length} itens feitos</p>
      <div class="h-3 bg-linha rounded-full overflow-hidden mb-3"><div class="h-full bg-[#15803D] transition-all" style="width:${pct}%"></div></div>
      <ul>
        ${PREVENCAO.map((t, i) => {
          const on = feito.includes(t);
          return `<li><label class="flex gap-3 items-center py-2 cursor-pointer">
            <input type="checkbox" data-check-item="${esc(t)}" id="c${i}" class="w-5 h-5 shrink-0 accent-ok" ${on ? "checked" : ""} />
            <span class="${on ? "line-through text-suave" : ""}">${esc(t)}</span>
          </label></li>`;
        }).join("")}
      </ul>
    </section>`;
  } else {
    conteudo = `<div class="space-y-5">
      <section class="bloco-alerta bloco-critico">
        <h2 class="font-titulo text-xl font-bold text-risco mb-3">Sinais de alarme: vá ao hospital já</h2>
        <ul class="list-disc pl-5 space-y-1 font-semibold">
          <li>Dor forte e contínua na barriga</li>
          <li>Vômitos persistentes</li>
          <li>Sangramento no nariz, na gengiva ou nas fezes</li>
          <li>Tontura, desmaio, muita sonolência ou irritação</li>
          <li>Dificuldade para respirar</li>
        </ul>
        <p class="mt-2">Podem surgir quando a febre começa a baixar. Emergência: SAMU 192.</p>
      </section>
      <section class="cartao p-5 min-w-0">
        <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Sintomas comuns</h2>
        <p>Febre alta, dor atrás dos olhos, manchas na pele, dor no corpo e nas articulações. Procure uma unidade de saúde e hidrate-se. <b>Não tome AAS, ibuprofeno ou outros anti-inflamatórios.</b></p>
      </section>
    </div>`;
  }

  return `<div class="max-w-3xl mx-auto space-y-5">
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Assuntos">
      ${tabs.map(([id, t]) => `<button data-sec="${id}" aria-pressed="${sec === id}" class="${chip(sec === id)}">${t}</button>`).join("")}
    </div>
    ${conteudo}
  </div>`;
}
