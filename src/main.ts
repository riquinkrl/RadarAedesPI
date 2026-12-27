import "./style.css";
import logoUrl from "./assets/logo.png";
import { AbaId, AppState, Relato, Selecao } from "./types";
import { load, save } from "./utils/storage";
import { alternarTema, getTema } from "./utils/tema";
import { BOTAO_TOPO, icon } from "./components/ui";
import { renderFooter } from "./components/Footer";
import { CENTRO, municipioEm } from "./components/Mapa";
import { ativarMapa, esquecerVista } from "./components/focoMapa";
import { ativarModaisMunicipios } from "./components/modalMunicipios";
import { botoesCompartilhar, copiarRelato } from "./components/compartilhar";
import { ativarDicaMapa } from "./components/dicaMapa";
import { LOCAIS } from "./utils/format";
import { renderTelaMapa } from "./views/TelaMapa";
import { renderTelaPerfil } from "./views/TelaPerfil";
import { renderTelaReportar } from "./views/TelaReportar";
import { renderTelaAlertas } from "./views/TelaAlertas";

const ABAS: Array<[AbaId, string, string]> = [
  ["mapa", "Mapa de calor", "map"],
  ["perfil", "Perfil e sazonalidade", "activity"],
  ["reportar", "Reportar foco", "megaphone"],
  ["alertas", "Alertas e prevenção", "shield"],
];

function abaInicial(): AbaId {
  const h = location.hash.slice(1) as AbaId;
  return ABAS.some((a) => a[0] === h) ? h : "mapa";
}

const meuMun = load<string>("ra-meu-mun", "");

const state: AppState = {
  aba: abaInicial(),
  sel: LOCAIS.includes(meuMun) ? { tipo: "municipio", nome: meuMun } : null,
  inicial: "",
  relatos: load<Relato[]>("ra-relatos", []),
  heat: true,
  relevo: true,
  secAlertas: "alertas",
};

let tipoSelecionado = "";
let fotoDataUrl: string | null = null;
let ultimoRelatoId: number | null = null;

function ir(aba: AbaId, sel?: Selecao): void {
  esquecerVista();
  state.aba = aba;
  if (sel !== undefined) state.sel = sel;
  try {
    history.replaceState(null, "", "#" + aba);
  } catch {}
  window.scrollTo(0, 0);
  render();
}

function render(): void {
  const root = document.getElementById("app");
  if (!root) return;
  const tema = getTema();

  let mainHtml = "";
  if (state.aba === "mapa") mainHtml = renderTelaMapa(state);
  else if (state.aba === "perfil") mainHtml = renderTelaPerfil();
  else if (state.aba === "reportar") mainHtml = renderTelaReportar(state.inicial, state.relatos);
  else mainHtml = renderTelaAlertas(state.secAlertas);

  root.innerHTML = `
    <header class="topo text-white">
      <div class="faixa py-4 flex flex-wrap items-center gap-3">
        <img src="${logoUrl}" alt="" width="48" height="48" class="w-12 h-12 aspect-square object-contain shrink-0 bg-white/95 rounded-full p-0.5" />
        <h1 class="min-w-0 font-titulo text-2xl font-extrabold leading-none">RadarAedes PI</h1>
        <div class="flex items-center gap-2 ml-auto">
          <button id="btn-tema" aria-label="${tema === "dark" ? "Usar tema claro" : "Usar tema escuro"}" title="${tema === "dark" ? "Tema claro" : "Tema escuro"}" class="${BOTAO_TOPO}">
            ${tema === "dark" ? icon("sun", 20) : icon("moon", 20)}
          </button>
          <div class="relative">
            <button id="btn-perfil" type="button" aria-label="Perfil e login" title="Perfil e login" class="${BOTAO_TOPO}">
              ${icon("user", 20)}
            </button>
            <p id="pop-perfil" class="cartao entrada hidden absolute right-0 top-full mt-2 z-40 w-60 p-4 text-sm text-tinta">
              <b class="block mb-1">Login em breve</b>Este site ainda não tem contas de usuário.
            </p>
          </div>
        </div>
      </div>
      <nav class="faixa flex overflow-x-auto" aria-label="Visões">
        ${ABAS.map(([id, t, ic]) => {
          const ativo = state.aba === id;
          return `<button data-aba="${id}" aria-current="${ativo ? "page" : "false"}" class="flex items-center gap-2 whitespace-nowrap px-4 py-3 font-bold border-b-4 ${ativo ? "border-[#FFFFFF] text-white" : "border-transparent text-white hover:bg-white/10"}">${icon(ic, 18)}${t}</button>`;
        }).join("")}
      </nav>
    </header>
    <main class="faixa py-6">${mainHtml}</main>
    ${state.aba !== "reportar" ? `<button id="btn-fab" class="fab sm:hidden" aria-label="Reportar foco">${icon("pin", 20)}Reportar foco</button>` : ""}
    ${renderFooter()}
  `;

  bindEvents();
}

function bindEvents(): void {
  document.getElementById("btn-tema")?.addEventListener("click", () => {
    alternarTema();
    render();
  });

  document.getElementById("btn-perfil")?.addEventListener("click", () => {
    document.getElementById("pop-perfil")?.classList.toggle("hidden");
  });

  document.getElementById("btn-fab")?.addEventListener("click", () => ir("reportar"));

  document.querySelectorAll<HTMLButtonElement>("[data-aba]").forEach((btn) => {
    btn.addEventListener("click", () => ir(btn.dataset.aba as AbaId));
  });

  if (state.aba === "mapa") bindMapaEvents();
  if (state.aba === "reportar") bindReportarEvents();
  if (state.aba === "alertas") bindAlertasEvents();
}

function bindMapaEvents(): void {
  ativarMapa(() => {
    state.sel = null;
    render();
  });

  ativarModaisMunicipios((nome) => {
    state.sel = { tipo: "municipio", nome };
    render();
    document.getElementById("mapa-svg")?.scrollIntoView({ block: "center" });
  });

  ativarDicaMapa();

  document.getElementById("meu-mun")?.addEventListener("click", () => {
    if (state.sel?.tipo !== "municipio") return;
    save("ra-meu-mun", load("ra-meu-mun", "") === state.sel.nome ? "" : state.sel.nome);
    render();
  });

  document.getElementById("filtro-local")?.addEventListener("change", (e) => {
    const val = (e.target as HTMLSelectElement).value;
    if (!val) state.sel = null;
    else if (val.startsWith("regiao:")) state.sel = { tipo: "regiao", id: val.slice(7) };
    else if (val.startsWith("municipio:")) state.sel = { tipo: "municipio", nome: val.slice(10) };
    render();
  });

  document.getElementById("limpar-filtro")?.addEventListener("click", () => {
    state.sel = null;
    render();
  });

  document.getElementById("f-heat")?.addEventListener("change", (e) => {
    state.heat = (e.target as HTMLInputElement).checked;
    render();
  });

  document.querySelectorAll<HTMLButtonElement>("[data-relevo]").forEach((b) => {
    b.addEventListener("click", () => {
      state.relevo = b.dataset.relevo === "true";
      render();
    });
  });

  document.querySelectorAll<Element>("[data-mun]").forEach((el) => {
    el.addEventListener("click", () => {
      const nome = el.getAttribute("data-mun");
      if (nome) {
        state.sel = { tipo: "municipio", nome };
        render();
      }
    });
  });

  document.querySelectorAll<Element>("[data-relato]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = Number(el.getAttribute("data-relato"));
      state.sel = { tipo: "relato", id };
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-sel-mun]").forEach((el) => {
    el.addEventListener("click", () => {
      const nome = el.dataset.selMun;
      if (nome) {
        state.sel = { tipo: "municipio", nome };
        render();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-reportar-aqui]").forEach((el) => {
    el.addEventListener("click", () => {
      state.inicial = el.dataset.reportarAqui || "";
      ir("reportar");
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-fechar-painel]").forEach((el) => {
    el.addEventListener("click", () => {
      state.sel = null;
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-remover-relato]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = Number(el.dataset.removerRelato);
      state.relatos = state.relatos.filter((r) => r.id !== id);
      save("ra-relatos", state.relatos);
      state.sel = null;
      render();
    });
  });
}

function bindReportarEvents(): void {
  tipoSelecionado = "";
  fotoDataUrl = null;

  document.getElementById("btn-gps")?.addEventListener("click", () => {
    const msg = document.getElementById("msg-gps");
    if (!navigator.geolocation) {
      if (msg) msg.textContent = "Localização indisponível aqui. Selecione o município na lista.";
      return;
    }
    if (msg) msg.textContent = "Buscando sua localização…";
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const m = municipioEm(coords.latitude, coords.longitude);
        if (!m) {
          if (msg) msg.textContent = "Sua posição parece estar fora do Piauí. Selecione na lista.";
          return;
        }
        const selEl = document.getElementById("r-mun") as HTMLSelectElement | null;
        if (selEl) selEl.value = m;
        if (msg) msg.textContent = `Município aproximado: ${m}. Confira antes de enviar.`;
      },
      () => {
        if (msg) msg.textContent = "Localização indisponível aqui. Selecione o município na lista.";
      },
      { timeout: 8000 }
    );
  });

  document.querySelectorAll<HTMLButtonElement>(".btn-tipo").forEach((btn) => {
    btn.addEventListener("click", () => {
      tipoSelecionado = btn.dataset.tipo || "";
      document.querySelectorAll<HTMLButtonElement>(".btn-tipo").forEach((b) => {
        const on = b === btn;
        b.setAttribute("aria-pressed", String(on));
        b.className =
          "btn-tipo flex items-center gap-2.5 min-h-[56px] rounded-xl border-2 px-3 text-left text-sm font-bold " +
          (on ? "border-marca bg-marca/10 text-marca" : "border-linha bg-superficie hover:border-marca");
      });
    });
  });

  document.getElementById("r-foto")?.addEventListener("change", (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 600 / img.width);
      const c = document.createElement("canvas");
      c.width = img.width * s;
      c.height = img.height * s;
      c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
      fotoDataUrl = c.toDataURL("image/jpeg", 0.7);
      const prev = document.getElementById("foto-preview") as HTMLImageElement | null;
      if (prev) {
        prev.src = fotoDataUrl;
        prev.classList.remove("hidden");
      }
      document.getElementById("foto-icone")?.classList.add("hidden");
      const lbl = document.getElementById("foto-label");
      if (lbl) lbl.textContent = "Trocar foto";
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });

  document.getElementById("form-relato")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const mun = (document.getElementById("r-mun") as HTMLSelectElement).value;
    const local = (document.getElementById("r-local") as HTMLInputElement).value.trim();
    const desc = (document.getElementById("r-desc") as HTMLTextAreaElement).value.trim();
    const erro = document.getElementById("erro-relato");

    if (!mun || !local || !tipoSelecionado) {
      if (erro) {
        erro.textContent = "Preencha município, bairro ou referência e tipo de foco.";
        erro.classList.remove("hidden");
      }
      return;
    }
    if (erro) erro.classList.add("hidden");

    const coords = CENTRO[mun] || [300, 300];
    const j = () => (Math.random() - 0.5) * 14;
    const r: Relato = {
      id: Date.now(),
      municipio: mun,
      local,
      tipo: tipoSelecionado,
      desc,
      foto: fotoDataUrl,
      x: coords[0] + j(),
      y: coords[1] + j(),
      data: new Date().toLocaleDateString("pt-BR"),
    };
    state.relatos.push(r);
    save("ra-relatos", state.relatos);
    ultimoRelatoId = r.id;
    const comp = document.getElementById("compartilhar-novo");
    if (comp) comp.innerHTML = botoesCompartilhar(r);
    const modal = document.getElementById("modal-ok") as HTMLDialogElement | null;
    modal?.showModal();
  });

  document.getElementById("fechar-modal")?.addEventListener("click", () => {
    const modal = document.getElementById("modal-ok") as HTMLDialogElement | null;
    modal?.close();
    render();
  });

  document.getElementById("ver-mapa-modal")?.addEventListener("click", () => {
    const modal = document.getElementById("modal-ok") as HTMLDialogElement | null;
    modal?.close();
    if (ultimoRelatoId !== null) ir("mapa", { tipo: "relato", id: ultimoRelatoId });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-ver-relato]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.verRelato);
      ir("mapa", { tipo: "relato", id });
    });
  });
}

function bindAlertasEvents(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-sec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.secAlertas = btn.dataset.sec as AppState["secAlertas"];
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-ir-regiao]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ir("mapa", { tipo: "regiao", id: btn.dataset.irRegiao || "capivara" });
    });
  });

  document.querySelectorAll<HTMLInputElement>("[data-check-item]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const item = cb.dataset.checkItem || "";
      const atual = load<string[]>("ra-check", []);
      const proximo = cb.checked ? [...atual, item] : atual.filter((x) => x !== item);
      save("ra-check", proximo);
      render();
    });
  });
}

// "Copiar texto" aparece em várias telas e no aviso de envio; um ouvinte atende todos.
document.addEventListener("click", (e) => {
  const botao = (e.target as Element).closest<HTMLElement>("[data-copiar]");
  const relato = botao && state.relatos.find((r) => r.id === Number(botao.dataset.copiar));
  if (botao && relato) copiarRelato(botao, relato);
});

window.addEventListener("hashchange", () => {
  const a = abaInicial();
  if (a !== state.aba) {
    state.aba = a;
    render();
  }
});

render();
