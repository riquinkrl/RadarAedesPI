// Compartilhamento de um relato: WhatsApp e cópia do texto. Nada passa por servidor próprio.
import { Relato } from "../types";

export function textoRelato(r: Relato): string {
  return [
    "Possível foco do Aedes aegypti (RadarAedes PI)",
    `Tipo: ${r.tipo}`,
    `Município: ${r.municipio}`,
    `Local: ${r.local}`,
    `Data: ${r.data}`,
    r.desc ? `Descrição: ${r.desc}` : "",
    "Relato de cidadão, não verificado.",
  ].filter(Boolean).join("\n");
}

export const linkWhatsApp = (r: Relato) => "https://wa.me/?text=" + encodeURIComponent(textoRelato(r));

const estilo = "inline-flex items-center min-h-[44px] rounded-[10px] text-sm font-semibold text-marca underline";

export function botoesCompartilhar(r: Relato): string {
  return `<span class="flex flex-wrap gap-x-4">
    <a data-zap href="${linkWhatsApp(r)}" target="_blank" rel="noopener" class="${estilo}">Enviar por WhatsApp</a>
    <button type="button" data-copiar="${r.id}" class="${estilo}">Copiar texto</button>
  </span>`;
}

export async function copiarRelato(botao: HTMLElement, r: Relato): Promise<void> {
  const texto = textoRelato(r);
  try {
    await navigator.clipboard.writeText(texto);
    botao.textContent = "Copiado!";
  } catch {
    // Sem acesso à área de transferência: mostra o texto selecionado para copiar à mão.
    const area = document.createElement("textarea");
    area.className = "campo mt-2";
    area.rows = 7;
    area.readOnly = true;
    area.value = texto;
    botao.parentElement?.after(area);
    area.select();
  }
}
