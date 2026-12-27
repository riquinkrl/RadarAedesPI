// Nome do município ao passar o mouse sobre o mapa.
import { NIVEL, municipio } from "../data";
import { casosTxt } from "../utils/format";

export function ativarDicaMapa(): void {
  const svg = document.getElementById("mapa-svg");
  const dica = document.getElementById("mapa-hover");
  if (!svg || !dica) return;
  const esconder = () => dica.classList.add("hidden");
  svg.addEventListener("pointermove", (e) => {
    const nome = e.pointerType === "mouse" ? (e.target as Element).closest("[data-mun]")?.getAttribute("data-mun") : null;
    if (!nome) return esconder();
    const d = municipio(nome);
    dica.textContent = [nome, d ? `${casosTxt(d)} casos` : "", d?.nivel ? NIVEL[d.nivel].label : ""].filter(Boolean).join(" · ");
    dica.classList.remove("hidden");
  });
  svg.addEventListener("pointerleave", esconder);
}
