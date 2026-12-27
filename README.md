
# RadarAedes PI

Protótipo de painel sobre a dengue no Piauí, feito para a disciplina de Análise e Projeto de Sistemas. Não tem vínculo oficial com órgãos de saúde.

## O que faz

- Mapa de calor por município, com foco no município ou no relato escolhido.
- Perfil e sazonalidade dos casos.
- Registro de focos, salvo só no navegador, com envio por WhatsApp ou cópia do texto.
- Alertas e orientações de prevenção.

## Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # gera a pasta dist
npm run preview  # abre a versão gerada
```

`npm run infodengue` baixa do InfoDengue os casos e o nível de alerta por município. Depois, rode `npm run build` de novo.

## Sobre os dados

Os números vêm da Sesapi, do Ministério da Saúde, do InfoDengue e de reportagens que os citam. As fontes e datas aparecem no rodapé do app. A relação nominal dos municípios em alto risco e dos silenciosos não foi localizada, por isso essas listas estão vazias.

Limites municipais: geodata-br (IBGE).

## Tecnologias

TypeScript, Vite e Tailwind CSS, sem framework.