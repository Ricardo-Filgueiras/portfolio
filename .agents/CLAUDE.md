# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Static personal portfolio for Ricardo Filgueiras (Data Analyst & AI Specialist), hosted on GitHub Pages. Single-page design with no build step — everything runs directly in the browser.

## Running the project

No build tools or package manager are used. Open the active HTML file directly in a browser, or serve with any static file server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

## File history

| File | Status | Notes |
|---|---|---|
| `index.html` | Versão anterior ativa | Design "Atmos/Strata" — azul navy, glass-morphism |
| `index-novo.html` | **Versão atual em desenvolvimento** | Design "Colosso" — terracota, editorial |
| `index-old-version.html` | Arquivado | Versão ainda mais antiga |

## Architecture (`index-novo.html`)

Tudo está contido no único arquivo HTML — sem build step, sem bundler:

- **CSS** — bloco `<style>` no `<head>` com variáveis CSS (`:root {}`) para todos os tokens de design, classes utilitárias, e media queries responsivas
- **JavaScript** — inline no final do `<body>`: IntersectionObserver para `.reveal`, nav scroll (`scrolled` class), mobile nav toggle
- **Sem dependências locais** — apenas Google Fonts via CDN

### External CDN dependencies
- Google Fonts: Caveat, Space Grotesk, Space Mono

### Files NOT linked to the active page
- `src/javascript/script.js` — legado, não importado
- `src/styles/style.css` — legado, não importado
- `src/javascript/tailwind-config.js` — legado, não importado

## Project rules (from `.agents/AGENTS.md`)

- Prefer arrow functions in JavaScript
- Stack: HTML, CSS, vanilla JavaScript only
- All scripts embedded in or linked from the main HTML file
- Images → `src/images/`, JS → `src/javascript/`, CSS → `src/styles/`

## Design system — "Colosso" (`index-novo.html`)

### Tokens de cor (CSS custom properties)

| Variável | Valor | Uso |
|---|---|---|
| `--bg-deep` | `#0d0a08` | Fundo principal — preto quente |
| `--bg-mid` | `#131008` | Seções alternadas |
| `--bg-card` | `#1c1410` | Cards, inputs |
| `--brick` | `#C0523A` | Acento primário — terracota |
| `--brick-dim` | `rgba(192,82,58,.45)` | Bordas e labels com brick |
| `--brick-fog` | `rgba(192,82,58,.08)` | Hover states, fundos sutis |
| `--cream` | `#ede5de` | Texto principal — creme quente |
| `--cream-dim` | `rgba(237,229,222,.5)` | Texto secundário / muted |
| `--line` | `rgba(255,255,255,.06)` | Divisores 1px — grid editorial |
| `--line-mid` | `rgba(255,255,255,.1)` | Bordas de botão outline |

### Tipografia

| Variável | Font | Uso |
|---|---|---|
| `--font-display` | Caveat (700) | Headings, logo RF., CTAs, números de seção |
| `--font-body` | Space Grotesk (300–500) | Parágrafos, descrições |
| `--font-mono` | Space Mono (400/700) | Labels (`LABEL`), tags técnicas, números de projeto |

### Classes utilitárias principais

| Classe | Descrição |
|---|---|
| `.label` | Rótulo de seção — mono, 9px, uppercase, brick-dim |
| `.display` | Heading display — Caveat bold, line-height .87 |
| `.body-sm` | Parágrafo — 13px, cream-dim, line-height 1.75 |
| `.reveal` / `.on` | Animação de entrada por scroll (IntersectionObserver) |
| `.btn .btn-brick` | Botão primário terracota |
| `.btn .btn-outline` | Botão secundário bordado |
| `.h-rule` / `.v-rule` | Linhas divisoras 1px horizontais/verticais |

### O que NÃO existe neste design (diferenças do index.html anterior)
- Sem glass-morphism (`.glass-strata`)
- Sem animações de aurora, órbita, star-field ou wave
- Sem Tailwind CDN / tokens `strata-*` ou `void`
- Sem azul (#3B82F6), Inter, JetBrains Mono, Outfit
- Sem scroll progress bar

## Design references

Arquivos de referência visual em `.agents/design/`:
- `inspiração 01–06.png` — moodboard: bustos clássicos, círculo vermelho + escultura, split claro/escuro, tipografia editorial oversized
- `Wireframes - Portfólio.dc.html` — 3 direções de wireframe (1a Colosso · 1b Convergência · 1c Contraste). **Direção implementada: 1a Colosso**
