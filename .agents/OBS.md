# Observações Multidisciplinares — index-novo.html

Registro de avaliações do portfólio sob a ótica de diferentes profissionais, para orientar a evolução do projeto.

---

## 🎨 Designer (UI/Visual/UX)

### Pontos positivos
- Sistema de tokens CSS bem estruturado — variáveis centralizadas com aliases de compatibilidade, fácil de manter e re-skinnable.
- Grid editorial consistente — uso de `.h-rule`/`.v-rule`, bordas 1px e grids de 3-4 colunas dá identidade "dashboard/blueprint" coerente com o público-alvo (dev/dados).
- Terminal card no hero — ótimo storytelling: em vez de dizer "eu programo", mostra código sendo digitado, reforçando a proposta de valor visualmente.
- Acordeão de projetos no formato problema→solução→resultado é excelente para conversão rápida.
- Poll qualificador no formulário de contato — sacada esperta de UX, pré-preenche a mensagem e já segmenta o lead.
- Acessibilidade básica cuidada — `prefers-reduced-motion` tratado, `aria-expanded` nos acordeões.
- Hierarquia tipográfica clara — display/mono/body bem diferenciados por peso e propósito.

### Pontos negativos / riscos
- Divergência da paleta documentada — `.agents/AGENTS.md`/`CLAUDE.md` descreve o design "Colosso" com `--brick: #C0523A` (terracota) e fonte Caveat, mas o arquivo usa `--accent: #FF4B36` (laranja-vermelho) e Space Grotesk/Inter/IBM Plex Mono. Doc e código desalinhados.
- Terminal do hero some no mobile (`.hero-model-wrap { display: none }`) — perde o elemento visual mais forte da seção em vez de adaptá-lo.
- Contraste de texto secundário — `--muted #9AA1AC` sobre `--bg #0D0F12` em `.body-sm` (13px) está no limite/abaixo de WCAG AA.
- Uso excessivo da cor de destaque (accent) — aparece em badge, botões, tags, números, labels, hovers — dilui a hierarquia visual.
- Inconsistências de conteúdo — badge diz "Q3 2026", footer diz "© 2025".
- `max-height: 600px` fixo no acordeão é frágil; conteúdo maior seria cortado sem aviso.
- Formulário de contato não funciona (`action="#" method="POST"` não envia a lugar nenhum).
- Link do currículo com espaço no path (`src/utils/Ricardo Profile.pdf`) — frágil, deveria ser URL-encoded ou renomeado.
- Seções com `min-height: 100vh` mesmo com conteúdo curto (ex.: `#quote`) criam espaços vazios grandes.
- Sem meta tags de SEO/social (`meta description`, Open Graph, Twitter Card).
- Acordeão sem suporte a teclado — `role="button"` sem `tabindex` nem handler de `Enter`/`Space`.

---

## 📈 Marketing / Conversão

### Pontos positivos
- Proposta de valor clara logo no hero — comunica em uma frase o que resolve, não só o que é.
- Badge de disponibilidade cria senso de urgência/escassez sutil.
- Prova social embutida nos serviços — cada card linka para um "prova →" (case real), conectando promessa a evidência.
- Estrutura de case em problema→solução→resultado — framework que recrutadores e clientes B2B usam para avaliar impacto.
- Canal do YouTube como ativo de funil — conteúdo educacional como prova de autoridade.
- Formulário qualificador (poll) reduz fricção e segmenta o lead antes mesmo de escrever a mensagem.
- CTA duplo no hero (ver projetos + YouTube) atende tanto quem quer contratar quanto quem quer conhecer o trabalho.

### Pontos negativos / oportunidades perdidas
- Resultados sem números concretos na maioria dos cases (ex.: "pipeline 100% automatizado" é vago vs. "redução de 70%" que é forte). Faltam métricas de negócio (receita, tempo, custo).
- Nenhum depoimento/testemunho de cliente real — a única citação é de autoria do próprio autor.
- Sem logos de empresas/clientes para ancorar confiança.
- CTA principal do formulário é genérico ("Enviar Mensagem →") — poderia ser mais orientado a resultado.
- Sem lead magnet / CTA intermediário de baixa fricção (ex.: diagnóstico gratuito, newsletter, call de 15min) — é "tudo ou nada".
- Formulário quebrado é crítico para conversão: cada lead que tenta enviar e falha é perda silenciosa.
- Falta de segmentação por público — a copy mistura freelancer, CLT e audiência do YouTube sem priorização clara.
- Sem SEO/compartilhamento social configurado — preview ruim ao compartilhar o link no LinkedIn/WhatsApp.
- "Disponível para projetos — Q3 2026" pode soar estranho dependendo de quando for lido.
- Nenhuma seção de "sobre mim"/bio pessoal — o site é 100% "o que eu entrego", zero "quem eu sou". Pessoas compram de pessoas.

---

## Outras visões sugeridas para avaliações futuras

- **Redator/Copywriter** — tom de voz, ritmo das frases, autenticidade vs. "vendido demais", variações de headline.
- **Especialista em Performance Web (Core Web Vitals)** — LCP/CLS, fontes externas, lazy loading de imagens/vídeos, animações.
- **Especialista em Acessibilidade (a11y)** — contraste real, navegação por teclado completa, leitura por screen reader, landmarks semânticos.
- **Recrutador técnico / Hiring Manager** — os projetos provam senioridade real? Links "VER →" deveriam apontar para repositórios específicos, não o perfil genérico do GitHub.
- **Especialista em SEO técnico** — estrutura semântica de headings, dados estruturados (schema.org Person/ProfilePage), sitemap, palavras-chave.
- **Product Designer / UX Researcher** — testes com usuários reais, tempo de compreensão da proposta de valor, mapas de calor de clique.
