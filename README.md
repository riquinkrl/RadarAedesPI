# RadarAedes PI

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

Protótipo de painel web para monitoramento, registro de focos e prevenção da dengue no estado do Piauí. Desenvolvido como projeto acadêmico para a disciplina de **Análise e Projeto de Sistemas**.

> **Aviso:** Este projeto tem caráter exclusivamente educativo e acadêmico, não possuindo vínculo oficial com órgãos governamentais ou secretarias de saúde.

---

## Funcionalidades

- **Mapa de calor interativo:** visualização da situação epidemiológica por município, com destaque e foco direto na cidade ou no relato selecionado.
- **Perfil e sazonalidade:** gráficos e indicadores sobre a evolução e a distribuição temporal dos casos.
- **Registro de focos:** formulário para relato de possíveis focos do *Aedes aegypti*, armazenado localmente no navegador (`localStorage`), com opção de envio via WhatsApp ou cópia do texto formatado.
- **Alertas e prevenção:** central de orientações e medidas de combate ao mosquito.

## Tecnologias utilizadas

- **TypeScript** — lógica da aplicação com tipagem estática.
- **Vite** — servidor de desenvolvimento e empacotamento (build).
- **Tailwind CSS** — estilização da interface.
- Sem uso de frameworks SPA (arquitetura modular em HTML, CSS e TypeScript).

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada — já inclui o `npm`).
- [Git](https://git-scm.com/) (opcional, caso prefira clonar via terminal em vez de baixar o `.zip`).

## Como executar localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/riquinkrl/RadarAedesPI.git](https://github.com/riquinkrl/RadarAedesPI.git)
   ```

2. **Entre na pasta criada pelo clone:**
   ```bash
   cd RadarAedesPI
   ```
   *(Confirme com `ls` ou `dir` se o arquivo `package.json` aparece na lista antes de seguir).*

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Abra no navegador:** acesse o endereço exibido no terminal (por padrão, `http://localhost:5173`).

> **Se preferir baixar o `.zip`:** extraia o arquivo, abra o terminal **diretamente dentro da pasta `RadarAedesPI-main`** (onde está o `package.json`) e rode apenas `npm install` e `npm run dev`.

> **Deu erro `ENOENT: no such file or directory, open '...package.json'`?**  
> O comando `npm install` foi executado fora da pasta do projeto. Entre nela com `cd RadarAedesPI` (ou `cd RadarAedesPI-main`) e tente novamente.

## Outros comandos

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Sobe o ambiente de desenvolvimento local com recarregamento automático. |
| `npm run build` | Compila e otimiza o projeto na pasta `dist/` para publicação/hospedagem. |
| `npm run preview` | Serve localmente a versão gerada em `dist/` para validar o resultado do `build`. |
| `npm run infodengue` | Atualiza os dados de casos e o nível de alerta por município via InfoDengue. *(Rode `npm run build` em seguida para refletir na versão final).* |

## Estrutura do projeto

```text
RadarAedesPI/
├── scripts/            # Scripts auxiliares (como a coleta de dados do InfoDengue)
├── src/                # Código-fonte em TypeScript, estilos e dados
├── index.html          # Página principal da aplicação
├── package.json        # Dependências e scripts npm
├── postcss.config.js   # Configuração do PostCSS
├── tailwind.config.js  # Configuração do Tailwind CSS
└── tsconfig.json       # Configuração do TypeScript
```

## Sobre os dados

Os dados exibidos no painel têm origem na **Sesapi** (Secretaria de Estado da Saúde do Piauí), no **Ministério da Saúde**, no **InfoDengue** e em reportagens jornalísticas que referenciam esses órgãos. As fontes detalhadas e datas de referência podem ser consultadas diretamente no rodapé da aplicação.

- **Limites municipais:** `geodata-br` (IBGE).
- **Observação:** a relação nominal dos municípios classificados em alto risco e dos municípios silenciosos não foi localizada nas fontes públicas consultadas; por esse motivo, essas listas permanecem vazias.

---

Desenvolvido por [@riquinkrl](https://github.com/riquinkrl).
