// Modais de listas de municípios (alto risco e silenciosos): busca, filtro por região e atalho para o mapa.
import { municipiosAltoRisco } from "../altoRisco";
import { ESTADO } from "../data";
import { municipiosSilenciosos } from "../municipiosSilenciosos";
import { LOCAIS, esc } from "../utils/format";
import { CENTRO } from "./Mapa";
import { icon } from "./ui";

interface Item { nome: string; detalhe: string; regiao?: string }
interface Lista {
  id: "risco" | "silenciosos";
  titulo: string;
  itens: Item[];
  vazio: string;
  fonte: string; // HTML fixo do rodapé
}

const sem = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const listas = (): Lista[] => [
  {
    id: "risco",
    titulo: `Municípios em alto risco (${ESTADO.altoRisco})`,
    itens: municipiosAltoRisco.map((m) => ({
      nome: m.nome,
      regiao: m.regiao,
      detalhe: m.iip != null ? `IIP ${String(m.iip).replace(".", ",")}% · Alto risco` : "Alto risco (IIP ≥ 4%)",
    })),
    vazio: `A Sesapi divulgou a contagem de ${ESTADO.altoRisco} municípios com índice de infestação de 4% ou mais, mas não localizamos a relação nominal.`,
    fonte: `Fonte: Inquérito Entomológico LIRAa/LIA, Sesapi, abr/2026. O levantamento de set–out/2026 apontou 1 município em risco e 16 em alerta (<a class="underline" href="https://portal.pi.gov.br/sesapi/2026/11/16/sesapi-convoca-municipios-para-dia-d-de-combate-a-dengue-no-piaui/" target="_blank" rel="noopener">Sesapi, 16/11/2026</a>).`,
  },
  {
    id: "silenciosos",
    titulo: `Municípios silenciosos (${ESTADO.silenciosos})`,
    itens: municipiosSilenciosos.map((m) => ({ nome: m.nome, regiao: m.regiao, detalhe: "Sem registro recente de casos" })),
    vazio: `A Sesapi divulgou a contagem de ${ESTADO.silenciosos} municípios sem registro recente de casos, mas não localizamos a relação nominal.`,
    fonte: "Fonte: Sesapi, abr/2026. Silencioso não significa sem dengue: pode haver casos não notificados.",
  },
];

function linha(m: Item): string {
  const noMapa = LOCAIS.includes(m.nome) && Boolean(CENTRO[m.nome]);
  return `<li data-item="${esc(sem(m.nome))}" data-regiao="${esc(m.regiao || "")}" class="flex items-center gap-3 py-2">
    <span class="min-w-0">
      <span class="block font-bold break-words">${esc(m.nome)}</span>
      <span class="block text-sm text-suave">${esc(m.detalhe)}</span>
    </span>
    ${noMapa ? `<button type="button" data-ver-mun="${esc(m.nome)}" class="ml-auto shrink-0 inline-flex items-center gap-1.5 min-h-[44px] rounded-[10px] px-2 text-sm font-semibold text-risco hover:underline">${icon("pin", 16)}Ver no mapa</button>` : ""}
  </li>`;
}

function corpo(l: Lista): string {
  if (!l.itens.length) {
    return `<div class="bloco-alerta text-sm">
      <p class="font-bold mb-1">Os nomes ainda não foram incluídos</p>
      <p>${l.vazio} Consulte a Sesapi ou a Secretaria de Saúde do seu município.</p>
    </div>`;
  }
  const regioes = [...new Set(l.itens.map((m) => m.regiao).filter((r): r is string => Boolean(r)))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  return `<div class="flex flex-col sm:flex-row gap-2 mb-2">
      <input type="search" data-busca class="campo" placeholder="Buscar município" aria-label="Buscar município" autocomplete="off" />
      ${regioes.length ? `<select data-filtro-regiao class="campo sm:w-48" aria-label="Filtrar por região"><option value="">Todas as regiões</option>${regioes.map((r) => `<option>${esc(r)}</option>`).join("")}</select>` : ""}
    </div>
    <p data-total role="status" class="text-sm text-suave">${l.itens.length} municípios</p>
    <ul class="divide-y divide-linha">${[...l.itens].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")).map(linha).join("")}</ul>
    <p data-nada class="hidden py-4 text-sm">Nenhum município encontrado.</p>`;
}

export function renderModaisMunicipios(): string {
  return listas()
    .map((l) => `<dialog id="modal-${l.id}" aria-labelledby="titulo-${l.id}" class="gaveta entrada">
    <div class="flex items-start gap-3 p-5 pb-3">
      <h2 id="titulo-${l.id}" class="font-titulo text-xl font-bold">${l.titulo}</h2>
      <button type="button" data-fechar aria-label="Fechar" class="ml-auto -mt-2 -mr-2 shrink-0 grid place-items-center w-11 h-11 rounded-[10px] hover:bg-fundo">${icon("x", 20)}</button>
    </div>
    <div class="px-5 overflow-y-auto min-h-0">${corpo(l)}</div>
    <p class="p-5 pt-3 text-xs text-suave border-t border-linha mt-3">${l.fonte}</p>
  </dialog>`)
    .join("");
}

export function ativarModaisMunicipios(verNoMapa: (nome: string) => void): void {
  document.querySelectorAll<HTMLDialogElement>("dialog.gaveta").forEach((modal) => {
    const id = modal.id.replace("modal-", "");
    document.getElementById(`abrir-${id}`)?.addEventListener("click", () => modal.showModal());
    modal.querySelector("[data-fechar]")?.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); // clique fora

    const busca = modal.querySelector<HTMLInputElement>("[data-busca]");
    const regiao = modal.querySelector<HTMLSelectElement>("[data-filtro-regiao]");
    const filtrar = () => {
      let n = 0;
      modal.querySelectorAll<HTMLLIElement>("[data-item]").forEach((li) => {
        const ok = (li.dataset.item || "").includes(sem(busca?.value.trim() || "")) && (!regiao?.value || li.dataset.regiao === regiao.value);
        li.classList.toggle("hidden", !ok);
        if (ok) n++;
      });
      const total = modal.querySelector("[data-total]");
      if (total) total.textContent = n === 1 ? "1 município" : `${n} municípios`;
      modal.querySelector("[data-nada]")?.classList.toggle("hidden", n > 0);
    };
    busca?.addEventListener("input", filtrar);
    regiao?.addEventListener("change", filtrar);

    modal.querySelectorAll<HTMLButtonElement>("[data-ver-mun]").forEach((b) => {
      b.addEventListener("click", () => {
        modal.close();
        verNoMapa(b.dataset.verMun || "");
      });
    });
  });
}
