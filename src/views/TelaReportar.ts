import { TIPOS } from "../data";
import { Relato } from "../types";
import { botoesCompartilhar } from "../components/compartilhar";
import { icon } from "../components/ui";
import { NOMES, esc } from "../utils/format";

export function renderTelaReportar(inicial: string, relatos: Relato[]): string {
  const ultimos = [...relatos].reverse().slice(0, 4);
  return `<div class="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-5 items-start">
    <section class="cartao p-5 min-w-0">
      <h2 class="font-titulo text-xl font-bold text-tinta mb-3">Reportar foco</h2>
      <p class="text-suave -mt-2 mb-4">Viu água parada? Marque o local em três passos.</p>
      <form id="form-relato" novalidate class="space-y-4">
        <fieldset class="rounded-xl border border-linha/70 p-4 min-w-0">
          <legend class="sr-only">Passo 1: Onde fica?</legend>
          <h3 class="flex items-center gap-2.5 font-titulo font-extrabold text-lg mb-3" aria-hidden="true">
            <span class="grid place-items-center w-8 h-8 rounded-full text-sm text-white bg-solida">1</span>
            Onde fica?
          </h3>
          <button type="button" id="btn-gps" class="botao-sec mb-2">${icon("locate", 18)}Usar minha localização</button>
          <p id="msg-gps" class="text-sm text-suave mb-2" role="status"></p>
          <div class="grid sm:grid-cols-2 gap-3">
            <label class="rotulo">Município *
              <select id="r-mun" class="campo">
                <option value="">Selecione</option>
                ${NOMES.map((n) => `<option value="${esc(n)}" ${n === inicial ? "selected" : ""}>${esc(n)}</option>`).join("")}
              </select>
            </label>
            <label class="rotulo">Bairro ou ponto de referência *
              <input id="r-local" class="campo" placeholder="Ex.: próximo à escola do bairro" />
            </label>
          </div>
        </fieldset>

        <fieldset class="rounded-xl border border-linha/70 p-4 min-w-0">
          <legend class="sr-only">Passo 2: O que você encontrou?</legend>
          <h3 class="flex items-center gap-2.5 font-titulo font-extrabold text-lg mb-3" aria-hidden="true">
            <span class="grid place-items-center w-8 h-8 rounded-full text-sm text-white bg-solida">2</span>
            O que você encontrou?
          </h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${TIPOS.map((t) => `<button type="button" data-tipo="${esc(t)}" aria-pressed="false" class="btn-tipo flex items-center gap-2.5 min-h-[56px] rounded-xl border-2 px-3 text-left text-sm font-bold border-linha bg-superficie hover:border-marca">${esc(t)}</button>`).join("")}
          </div>
        </fieldset>

        <fieldset class="rounded-xl border border-linha/70 p-4 min-w-0">
          <legend class="sr-only">Passo 3: Enviar</legend>
          <h3 class="flex items-center gap-2.5 font-titulo font-extrabold text-lg mb-3" aria-hidden="true">
            <span class="grid place-items-center w-8 h-8 rounded-full text-sm text-white bg-solida">3</span>
            Enviar
          </h3>
          <label class="rotulo mb-3">Descrição (opcional)
            <textarea id="r-desc" rows="3" class="campo"></textarea>
          </label>
          <label class="flex flex-col items-center gap-2 border-2 border-dashed border-linha rounded-xl p-5 mb-3 cursor-pointer text-center hover:border-marca">
            <img id="foto-preview" class="max-h-48 rounded hidden" alt="Prévia da foto" />
            <span id="foto-icone" class="text-marca">${icon("camera", 30)}</span>
            <span id="foto-label" class="font-semibold">Adicionar foto (simulação, fica só neste navegador)</span>
            <input id="r-foto" type="file" accept="image/*" class="sr-only" />
          </label>
          <p id="erro-relato" role="alert" class="font-semibold text-risco mb-3 hidden"></p>
          <button class="botao w-full inline-flex items-center justify-center gap-2" type="submit">
            ${icon("megaphone", 18)}
            Enviar relato
          </button>
        </fieldset>
      </form>
    </section>

    <div class="space-y-5">
      <section class="bloco-alerta">
        <h2 class="font-titulo font-extrabold text-lg mb-2">Antes de enviar</h2>
        <p class="mb-3">Este é um protótipo acadêmico. O relato <b>não chega à Sesapi nem à prefeitura</b>.</p>
        <p>Para um foco real, procure a Vigilância em Saúde ou o agente de endemias do seu município. Não fotografe pessoas.</p>
      </section>
      <section class="bloco-relato">
        <h2 class="font-titulo font-extrabold text-lg mb-2">Relatos da comunidade</h2>
        ${
          ultimos.length
            ? `<ul class="divide-y divide-linha">${ultimos
                .map((r) => `<li class="py-2"><b>${esc(r.tipo)}</b><span class="block text-sm text-suave">${esc(r.municipio)} · ${esc(r.data)}</span><button type="button" data-ver-relato="${r.id}" class="inline-flex items-center gap-1.5 min-h-[44px] rounded-[10px] text-sm font-semibold text-marca underline">${icon("pin", 16)}Mostrar no mapa</button>${botoesCompartilhar(r)}</li>`)
                .join("")}</ul>`
            : `<p>Nenhum relato neste navegador ainda.</p>`
        }
      </section>
    </div>

    <dialog id="modal-ok" aria-labelledby="confirmacao" class="caixa entrada">
      <span class="inline-block text-ok mb-3">${icon("check-circle", 56)}</span>
      <h2 id="confirmacao" class="font-titulo text-xl font-bold mb-2">Relato incluído no sistema, obrigado pela contribuição!</h2>
      <p class="text-sm text-suave mb-5">Protótipo: o relato fica só neste navegador e não chega à Sesapi nem à prefeitura.</p>
      <div id="compartilhar-novo" class="flex flex-col items-center mb-3"></div>
      <div class="flex flex-wrap justify-center gap-3">
        <button type="button" id="fechar-modal" class="botao">Fechar</button>
        <button type="button" id="ver-mapa-modal" class="inline-flex items-center justify-center min-h-[44px] rounded-[10px] border px-4 text-sm font-semibold bg-superficie text-tinta border-linha hover:border-tinta">Mostrar no mapa</button>
      </div>
    </dialog>
  </div>`;
}
