export function renderFooter(): string {
  return `<footer class="faixa pb-28 sm:pb-6 text-sm text-suave">
    <div class="border-t border-linha pt-4">
      <details>
        <summary>Ver fontes e metodologia</summary>
        <div class="space-y-3 pb-3">
          <p class="font-bold text-tinta">Referências principais</p>
          <ul class="list-disc pl-5 space-y-1">
            <li><a class="font-semibold text-marca underline break-words" href="https://www.pi.gov.br/sesapi-intensifica-acoes-de-prevencao-a-dengue-nos-224-municipios-do-piaui/" target="_blank" rel="noreferrer">Sesapi / Governo do Piauí (nov/2026)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/estudos-e-notas-informativas/2026/nota-informativa-no-15-2026-cgarb-dedt-svsa-ms.pdf" target="_blank" rel="noreferrer">Ministério da Saúde: Nota Informativa nº 15/2026 (dez/2026)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://info.dengue.mat.br/relatorios/Estados/PI/Estado/EPI-2026/EPI-202617.pdf" target="_blank" rel="noreferrer">InfoDengue: Boletim Estadual PI, SE 17/2026</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://novosite.ciaten.org.br/2026/05/02/ciaten-dengue-mata-mais-em-abril-e-maio-no-piaui-diz-levantamento-2/" target="_blank" rel="noreferrer">CIATEN / UFPI (mai/2026)</a></li>
          </ul>
          <p class="font-bold text-tinta">Datas de corte e critérios</p>
          <ul class="list-disc pl-5 space-y-1">
            <li>Casos em 2026: notificados até 16/11 (Sesapi).</li>
            <li>Incidência: SE 01–49, sobre 19.662 casos prováveis (Ministério da Saúde).</li>
            <li>Óbitos: até ago/2026. Alto risco (LIRAa/LIA) e silenciosos: abr/2026.</li>
            <li>Gravidade, sexo e regiões Entre Rios e Serra da Capivara: jul/2026.</li>
            <li>* Letalidade de 2,55%: óbitos entre os casos graves e com sinais de alarme somados.</li>
            <li>135,5%: até a SE 17, dengue e chikungunya juntas (InfoDengue).</li>
            <li>Sazonalidade: óbitos, CIATEN/UFPI (2003–2025); pico de casos, 2011–2021.</li>
            <li>Casos por ano: DATASUS/SINAN e Sesapi. No acumulado, só 16/11 conta notificados.</li>
          </ul>
          <p class="font-bold text-tinta">De onde vieram os números</p>
          <p>Parte dos números de 2026 vem de reportagens que citam a Sesapi e o InfoDengue:</p>
          <ul class="list-disc pl-5 space-y-1">
            <li><a class="font-semibold text-marca underline break-words" href="https://somosnoticia.com.br/mortes-dengue-piaui-2026-casos-provaveis/" target="_blank" rel="noreferrer">Totais, regiões, Teresina e Esperantina (24/08)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://portalsrn.com.br/noticia/6675/sao-raimundo-nonato-registra-860-casos-provaveis-de-dengue-e-uma-morte-confirmada-em-2026" target="_blank" rel="noreferrer">São Raimundo Nonato (24/08)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://www.tribunadeparnaiba.com/2026/07/dengue-parnaiba-222-casos-confirmados-morte-2026/" target="_blank" rel="noreferrer">Parnaíba (24/07)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://portalodia.com/noticias/saude/piaui-supera-8-mil-casos-de-dengue-em-2026-sul-do-estado-enfrenta-alta-incidencia-456986.html" target="_blank" rel="noreferrer">Níveis InfoDengue, Oeiras, Simplício Mendes e faixa de 20 a 29 anos (maio)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://portalodia.com/noticias/piaui/menina-de-dois-anos-morre-vitima-de-dengue-no-piaui-estado-registra-11o-obito-em-2026-460426.html" target="_blank" rel="noreferrer">Sexo (13/07)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://g1.globo.com/pi/piaui/noticia/2026/04/10/piaui-municipios-alto-risco-dengue.ghtml" target="_blank" rel="noreferrer">g1: municípios em alto risco e silenciosos (10/04)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://g1.globo.com/pi/piaui/noticia/2026/07/13/piaui-mortes-dengue.ghtml" target="_blank" rel="noreferrer">g1: casos graves, regiões e sexo (13/07)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://www.gp1.com.br/piaui/noticia/2026/8/23/piaui-chega-a-15-mortes-por-dengue-em-2026-aponta-sesapi-629793.html" target="_blank" rel="noreferrer">GP1: 15 óbitos (23/08)</a></li>
            <li><a class="font-semibold text-marca underline break-words" href="https://piauihoje.com/noticias/saude/sesapi-amplia-combate-a-dengue-em-todos-os-municipios-piauienses-471606.html" target="_blank" rel="noreferrer">19.913 casos até 16/11</a></li>
          </ul>
          <p>Históricos: DATASUS/SINAN, artigo da REMUNOM (2020–2024) e, do material do projeto, Tajra et al. (JCS HU-UFPI, 2022) e Sousa et al. (BJHR, 2023).</p>
          <p><b>Níveis:</b> Baixo risco (verde), Atenção (amarelo), Transmissão (laranja) e Epidemia (vermelho). Onde não há dado, o site não estima.</p>
        </div>
      </details>
      <p>Limites municipais: geodata-br (IBGE). Protótipo acadêmico da disciplina de Análise e Projeto de Sistemas, sem vínculo oficial.</p>
    </div>
  </footer>`;
}
