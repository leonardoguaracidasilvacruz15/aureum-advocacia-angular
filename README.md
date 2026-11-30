<div align="center">

# AUREUM

### Advocacia & Consultoria

**Uma presença digital institucional com identidade preta e dourada.**

Aplicação frontend desenvolvida em Angular para apresentar um escritório de advocacia fictício, suas especialidades e seus canais de contato.

![Angular 21](https://img.shields.io/badge/Angular-21-151515?style=for-the-badge&logo=angular&logoColor=C6A56C)
![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9-151515?style=for-the-badge&logo=typescript&logoColor=C6A56C)
![HTML5](https://img.shields.io/badge/HTML5-151515?style=for-the-badge&logo=html5&logoColor=C6A56C)
![SCSS](https://img.shields.io/badge/SCSS-151515?style=for-the-badge&logo=sass&logoColor=C6A56C)

[Apresentação](#apresentação) · [Funcionalidades](#funcionalidades) · [Interface](#interface) · [Arquitetura](#arquitetura) · [Execução local](#execução-local) · [Aprendizados](#aprendizados)

</div>

> **Projeto fictício, educacional e demonstrativo.** A AUREUM não representa um escritório real. Os textos, contatos e endereço são ilustrativos e não constituem oferta de serviços ou orientação jurídica.

## Apresentação

A **AUREUM — Advocacia & Consultoria** é um site institucional de página única que explora a construção de uma identidade visual consistente para o segmento jurídico. A proposta reúne apresentação da marca, missão, visão e valores, áreas de atuação e informações de atendimento em uma navegação contínua.

O projeto integra meu portfólio de desenvolvimento Full Stack e evidencia, nesta aplicação, o trabalho de **frontend**: composição de componentes Angular, organização de templates, estilização com SCSS e apresentação de conteúdo institucional. Esta versão não possui backend ou integração com banco de dados.

### Objetivo

Desenvolver uma interface clara, elegante e organizada, capaz de comunicar credibilidade por meio da hierarquia das informações, da tipografia e da combinação entre preto, dourado e superfícies claras.

## Funcionalidades

- **Cabeçalho com identidade da marca** e posicionamento fixado durante a rolagem por meio de `position: sticky`.
- **Navegação interna por âncoras** para Home, Sobre, Áreas de atuação e Fale conosco.
- **Rolagem suave**, com compensação do espaço ocupado pelo cabeçalho.
- **Banner principal com estética 3D**, utilizando uma imagem estática da identidade AUREUM e da representação da Justiça.
- **Missão, Visão e Valores** apresentados em cards com ícones SVG.
- **Seis áreas de atuação:** Direito Penal, Civil, Trabalhista, Empresarial, de Família e Previdenciário.
- **Seção de contato informativa**, com telefone, e-mail e horário de atendimento demonstrativos.
- **Rodapé institucional**, com endereço ilustrativo e identificação de Instagram, LinkedIn e Facebook.
- **Favicon SVG personalizado** e título da página alinhados à marca.
- **Adaptações de layout por media queries**, transições visuais e tratamento de `prefers-reduced-motion` nos estilos.

As informações de contato e as redes sociais têm finalidade de apresentação. Não há formulário de envio, autenticação, agendamento ou integração com APIs nesta versão. O banner é uma imagem, não uma cena 3D interativa.

## Interface

Os registros abaixo são **capturas reais da aplicação**, preservados como fornecidos. As imagens estão na pasta [`screenshots`](./screenshots), com caminhos relativos para exibição no GitHub.

### 1. Home — Header e banner 3D

Apresentação da marca, menu de navegação e banner de abertura com a identidade visual do projeto.

![Home da AUREUM com cabeçalho preto e dourado e banner com imagem da Justiça em estética 3D](./screenshots/01-home-header-banner.png)

### 2. Missão, Visão e Valores

Cards institucionais com ícones, títulos e textos que organizam a apresentação dos princípios da marca fictícia.

![Seção Missão, Visão e Valores da AUREUM com três cards claros e ícones dourados](./screenshots/02-missao-visao-valores.png)

### 3. Áreas de atuação

Especialidades jurídicas apresentadas em cards numerados, sobre uma seção de fundo escuro.

![Seção Áreas de atuação da AUREUM com cards de especialidades jurídicas e detalhes dourados](./screenshots/03-areas-de-atuacao.png)

### 4. Fale conosco

Informações demonstrativas de telefone, e-mail e horário de atendimento, distribuídas em três cards.

![Seção Fale conosco da AUREUM com cards de telefone, e-mail e atendimento](./screenshots/04-fale-conosco.png)

### 5. Footer — Localização e redes sociais

Encerramento da página com assinatura visual, endereço ilustrativo, redes sociais e indicação do caráter demonstrativo.

![Rodapé da AUREUM com identidade visual, localização demonstrativa, redes sociais e aviso de portfólio](./screenshots/05-footer-localizacao-redes.png)

### 6. Favicon personalizado

Identificação da aplicação na aba do navegador, com o símbolo e o título da AUREUM.

![Aba do navegador com favicon personalizado e o título AUREUM Advocacia e Consultoria](./screenshots/06-favicon.png)

## Tecnologias

| Tecnologia | Aplicação no projeto |
| --- | --- |
| **Angular 21** | Composição da interface em componentes e inicialização da aplicação. |
| **TypeScript 5.9** | Definição dos componentes e configuração tipada do projeto. |
| **HTML5** | Estrutura semântica dos templates, seções, cards e navegação. |
| **SCSS** | Estilos por componente, variáveis de cor, estados de interação e media queries. |
| **SVG** | Logotipo, ícones institucionais e favicon personalizado. |
| **Angular CLI / npm** | Execução local, build e scripts de desenvolvimento. |

## Arquitetura

A aplicação utiliza **componentes standalone**, importados diretamente pelo componente raiz `App`. O arquivo `app.html` compõe as seções na ordem de leitura da página; a navegação é feita por âncoras HTML, sem rotas configuradas para essas seções.

```text
advocacia-angular/
├── public/
│   ├── imagemAdv.png             # Imagem do banner principal
│   ├── favicon.svg               # Favicon utilizado pela página
│   └── favicon.ico
├── screenshots/                  # Capturas utilizadas neste README
│   ├── 01-home-header-banner.png
│   ├── 02-missao-visao-valores.png
│   ├── 03-areas-de-atuacao.png
│   ├── 04-fale-conosco.png
│   ├── 05-footer-localizacao-redes.png
│   └── 06-favicon.png
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/           # Marca, navegação e chamada de contato
│   │   │   ├── main/             # Banner e seção Home
│   │   │   ├── sobre/            # Missão, Visão e Valores
│   │   │   ├── areas/            # Especialidades jurídicas
│   │   │   ├── contato/          # Informações de atendimento
│   │   │   └── footer/           # Identidade, localização e redes sociais
│   │   ├── app.ts               # Componente raiz e imports das seções
│   │   ├── app.html             # Composição da página
│   │   ├── app.scss             # Estilos do componente raiz
│   │   ├── app.config.ts        # Providers da aplicação
│   │   └── app.spec.ts          # Arquivo de testes do componente raiz
│   ├── main.ts                  # bootstrapApplication
│   ├── index.html               # Documento inicial, título e favicon
│   └── styles.scss              # Reset e comportamento global de rolagem
├── angular.json                 # Configurações de build e execução
├── package.json                 # Dependências e scripts npm
├── package-lock.json            # Registro das versões das dependências
├── tsconfig.json                # Configuração TypeScript
├── tsconfig.app.json
├── tsconfig.spec.json
└── README.md
```

Cada diretório em `components` contém os arquivos `.ts`, `.html`, `.scss` e `.spec.ts` do respectivo componente. Essa separação mantém estrutura, apresentação e definição do componente em arquivos próprios.

### Composição da página

```text
App
 ├─ Header   → navegação interna
 ├─ Main     → Home e banner
 ├─ Sobre    → apresentação institucional
 ├─ Areas    → especialidades
 ├─ Contato  → informações de atendimento
 └─ Footer   → localização e redes sociais
```

## Execução local

### Pré-requisitos

- **Node.js 22.12 ou superior da linha 22.x**, ou **Node.js 24.x**, compatíveis com a versão do Angular CLI utilizada.
- **npm** — o `package.json` registra `npm@11.6.2` como gerenciador do projeto.
- **Git**, caso o projeto seja obtido por clonagem.

### Instalação e desenvolvimento

```bash
git clone https://github.com/leonardoguaracidasilvacruz15/aureum-advocacia-angular.git
cd aureum-advocacia-angular
npm ci
npm start
```

Abra **[http://localhost:4200](http://localhost:4200)** no navegador. O servidor de desenvolvimento atualiza a aplicação quando os arquivos são modificados.

Se você já possui o projeto no computador, entre na pasta local dele antes de executar `npm ci` e `npm start`. O nome da pasta pode ser diferente do nome do repositório.

### Scripts disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento Angular. |
| `npm run build` | Gera o build; a configuração padrão é de produção. |
| `npm run watch` | Recompila o projeto em modo de desenvolvimento a cada alteração. |
| `npm test` | Executa o runner de testes configurado no projeto, baseado em Vitest. |

Os artefatos do build são gerados em `dist/`. Os arquivos `.spec.ts` e o script de testes fazem parte da estrutura do projeto; sua presença não representa, por si só, cobertura completa de testes.

## Aprendizados

O desenvolvimento exercita conhecimentos que fazem parte da minha formação como desenvolvedor Full Stack:

- **Componentização Angular:** divisão de uma página institucional em unidades com responsabilidades próprias.
- **Inicialização standalone:** composição do componente raiz e uso de `bootstrapApplication` com configuração de providers.
- **Separação de responsabilidades:** organização de TypeScript, templates HTML e estilos SCSS por componente.
- **Identidade visual:** aplicação consistente da paleta preta e dourada em marca, tipografia, ícones e cards.
- **Layout adaptável:** uso de Flexbox, Grid e media queries para reorganizar os elementos em diferentes larguras.
- **Navegação e semântica:** links internos, organização por seções, texto alternativo no banner e elementos estruturais HTML.
- **Preferências de movimento:** tratamento de rolagem e transições para `prefers-reduced-motion`.
- **Documentação para portfólio:** apresentação da arquitetura, registro visual da interface e instruções de execução reproduzíveis.

## Contexto demonstrativo

Este repositório tem finalidade **educacional e de portfólio**. A identidade AUREUM, as áreas jurídicas apresentadas e os dados de contato compõem uma demonstração de desenvolvimento web. Não há vínculo com um escritório real, atendimento jurídico ou coleta de solicitações pela aplicação.

---

<div align="center">

**AUREUM — Advocacia & Consultoria**  
Interface institucional · Angular · TypeScript · SCSS

</div>
