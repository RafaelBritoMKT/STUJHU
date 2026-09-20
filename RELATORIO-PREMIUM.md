# STUJHU — relatório da retomada premium

Data: 18/09/2026. Implementação concluída nesta rodada; revisão visual interativa pendente por ausência de navegador conectado.

## Estado encontrado antes das alterações

- Concluído anteriormente e preservado: estrutura de seções, textos principais, URLs, menu modal, fontes, metadados, componentes de imagem, Lenis e base de acessibilidade.
- Parcial: composição fotográfica premium, acabamento metálico, PodCorte compacto, responsividade e Footer Reveal. A rodada anterior ainda utilizava as fotos antigas e o poster extraído do vídeo.
- Não iniciado no estado encontrado: mapeamento dos novos assets, oito desenhos lineares de Serviços, composição de quatro blocos de Histórias, poster obrigatório fornecido e correção da causa do espaço Manifesto → Profissional.
- A retomada preservou a arquitetura e concluiu essas alterações. Não houve reconstrução do projeto.

## 1. Arquivos modificados nesta retomada

- `lib/assets.ts`: novos caminhos reais.
- `app/globals.css`: composição, cores, responsividade, transições e acabamento.
- `app/layout.tsx`: importação do CSS editorial.
- `app/editorial-sections.css` (novo): Serviços e Histórias.
- `components/Header.tsx`: transição após 80px de scroll.
- `components/Hero.tsx`: tamanho responsivo da nova foto.
- `components/Manifesto.tsx`: tamanho responsivo da foto.
- `components/Professional.tsx`: foto, descrição alternativa e tamanho responsivo.
- `components/Services.tsx`: oito SVGs lineares próprios.
- `components/Experience.tsx`: quatro fotografias e indicador de progresso.
- `components/PodCorte.tsx`: poster fornecido, carregamento e reprodução.
- `components/Stories.tsx`: quatro blocos e estrutura preparada para conteúdo real adicional.
- `components/Motion.tsx`: timeline inicial, retirada do pin do Manifesto, galeria, transições e limpeza dos efeitos.
- `components/CustomCursor.tsx`: distinção entre links, botões, PLAY e ARRASTE.
- `hooks/useLenis.ts`: referência da instância para navegação imediata da galeria sem disputar com a animação de scroll.
- `IMPLEMENTACAO.md`: identificação do documento histórico e referência ao relatório atual.
- `RELATORIO-PREMIUM.md` (novo): este relatório.

Booking e Footer foram refinados pelo CSS; seus componentes foram preservados. Nenhum asset foi renomeado, movido, convertido ou criado nesta retomada.

## 2. Dependências

Nenhuma adicionada nesta rodada. GSAP 3.15.0 e Lenis 1.3.26 já instalados e utilizados. ScrollTrigger pertence ao GSAP. Next.js 16.3.5, React 19.2.8 e TypeScript 5.9.3 verificados localmente.

## 3 e 4. Assets reais e uso por seção

| Arquivo | Tipo | Conteúdo | Uso |
| --- | --- | --- | --- |
| `Hero.png` | PNG | Jhulliano sentado, roupa clara, retrato editorial | Hero |
| `Manifesto.png` | PNG | Interior do studio, Jhulliano de braços abertos | Manifesto |
| `Profissional.png` | PNG | Close com roupa clara e luz lateral | Profissional |
| `Experiencia.png` | PNG | Atendimento e ambiente do studio | Experiência / Ambiente |
| `Experiencia 2.png` | PNG | Precisão no atendimento | Experiência / Detalhes |
| `Experiencia 3.png` | PNG | Atendimento em preto e branco | Experiência / Processo |
| `Experiencia 4.jpg` | JPEG | Profissional e cliente após atendimento | Experiência / Presença |
| `FOTO CLIENTE (1).jpg` | JPEG | Cliente real com corte e barba finalizados | Histórias Reais |
| `Agende seu horario.png` | PNG | Retrato sorrindo, roupa preta e fundo verde | Agendamento |
| `PodCorte-Poster.png` | PNG | Composição fornecida com identidade PodCorte | Poster nativo e camada de transição do vídeo |
| `PODCORTE.STUJHU.mp4` | MP4 | Vídeo real PodCorte | Player |
| `STYHU_logo_branca_transparente.svg` | SVG | Logo branca | Header, preloader e Footer |
| `STYHU_logo_circular_sem_borda_verde FAVICON.svg` | SVG | Logo circular verde | Favicon |

Fotos em `public/assets/fotos`, mídia em `public/assets/video` e logos em `public/assets/logos`. Os nomes físicos STYHU foram preservados; a marca exibida continua STUJHU. As alternativas colorida e preta permanecem disponíveis para fundo claro, sem uso forçado nas seções atuais.

Espaços são codificados por `encodeURIComponent` em `lib/assets.ts`. Exemplo: `/assets/fotos/Agende%20seu%20horario.png`. Os parênteses de `/assets/fotos/FOTO%20CLIENTE%20(1).jpg` permanecem literais, conforme a rota pública já validada neste Next.js.

## 5. Hero

Composição assimétrica: texto à esquerda e retrato à direita, limitado por largura e altura da tela, com integração ao preto pelas bordas. Sem ampliar a foto como wallpaper. Header transparente sobreposto, escurecendo com blur e linha metálica após 80px. Timeline: preloader de aproximadamente 0,98s, máscara da imagem, linhas do título, subtexto e CTAs. Parallax desktop discreto e escala até 1,04.

## 6 e 7. Espaço Manifesto → Profissional

A causa identificada foi o pin do ScrollTrigger no Manifesto, que acrescentava um spacer de 440px, somado aos espaçamentos da composição. O pin foi removido; a revelação passa a acompanhar o fluxo natural. A foto atravessa parcialmente o limite da seção, com espaçamento coordenado no Profissional. A correção não depende apenas de reduzir padding.

## 8. Serviços

Oito ilustrações SVG lineares próprias, sem biblioteca adicional. Grade 4 × 2 no desktop e duas colunas no celular. Linhas finas, tons grafite/champagne e deslocamento discreto no hover. Sem cards, preços ou tempos.

## 9. Experiência

Quatro janelas editoriais de tamanhos diferentes, recortes individuais, sobreposição discreta e P&B preservado. A altura das fotos considera o espaço disponível no desktop. Scroll vertical controla translateX apenas acima de 1099px e quando existe overflow; pin abaixo do header e percurso limitado a 1250px. Escala interna até 1,04, movimento vertical pequeno, progresso, arraste e teclado. A navegação imediata usa a instância Lenis para interromper corretamente um movimento suave anterior. Mobile usa rolagem nativa com snap.

Na saída, fundo e imagens escurecem gradualmente para introduzir o PodCorte.

## 10 e 11. PodCorte

Player 16:9 limitado a 1100px, título e margens mais compactos. Uso confirmado de `PodCorte-Poster.png` no atributo `poster` do elemento video e na camada que desaparece suavemente após `playing`. Nenhum novo poster foi gerado. O JPEG extraído na rodada anterior permanece no disco, sem referência no player.

O PNG fornecido passa pelo otimizador do Next, mantendo o original intacto. URL de 1200px/qualidade 85 compartilhada pelo poster e camada de transição; resposta WebP medida em 69.892 bytes nesta verificação. O vídeo não tem src inicial, usa `preload="none"` e só é solicitado após PLAY. Controles nativos após iniciar, reprodução inline, mensagem de erro e link real para YouTube.

Vídeo: `PODCORTE.STUJHU.mp4`, 5.302.902 bytes, 1276 × 718, aproximadamente 44,673s conforme auditoria anterior. A requisição parcial foi verificada novamente: HTTP 206.

## 12. Histórias Reais

Quatro blocos: título, frase institucional aprovada, foto real e avaliação 5,0/92 avaliações com estrelas e G discreto. Nenhum depoimento ou nome inventado. Valores mantidos conforme briefing, sem consulta em tempo real ao Google. Setas preparadas para futuros conteúdos reais, desabilitadas enquanto há apenas uma entrada. No celular: título, frase, foto e avaliação, nesta ordem.

## 13. Agendamento mobile

Nova foto com crop controlado, tamanho contido e integração ao oliva na base. A frase editorial passou a ficar abaixo da imagem no celular, em escala pequena, sem cobrir rosto ou CTA. Texto e URL de agendamento preservados.

## 14. Footer Reveal

Footer sticky com z-index inferior ao main: o final do Agendamento sobe e revela o rodapé. Frase reduzida em aproximadamente 30%. Nas condições de fallback e reduced motion, o footer permanece no fluxo normal.

## 15. Acabamento metálico

Base preto #090A09, carvão #141511, off-white #F1EEE6 e oliva #4E5B34. Bronze/champagne envelhecido em gradientes sutis, bordas de 1px, divisores, estrelas, ícones, setas e estados de interação. Sem grandes áreas douradas ou brilho animado. Fotografias novas preservam o tratamento original, sem filtros fortes adicionais.

## 16. Mobile e performance

Regras específicas para mobile e tablet; Serviços em duas colunas, Histórias empilhadas, fotos contidas, Agendamento sem frase sobreposta, menu fullscreen nativo. Galeria sem pin abaixo de 1100px. `next/image` com sizes, proporções reservadas e lazy loading das fotos secundárias; Hero usa `preload`, API atual do Next 16. Poster otimizado e vídeo sob demanda. Nenhuma dependência adicional.

Revisão visual nas larguras 1440, 1920, 768, 375, 390 e 430px: **pendente**. A ferramenta de navegador continuou retornando lista vazia mesmo após a tentativa de reconexão. Não foram alegados testes visuais, de console ou de hydration sem execução.

## 17. Reduced motion, acessibilidade e SEO

Preferência acompanhada dinamicamente: sem preloader, cursor animado, Lenis, pin, scrub ou parallax; conteúdo permanece visível e galeria nativa. Contextos GSAP, observadores, eventos e ticker têm limpeza no descarte.

Preservados: foco visível, skip link, botões semânticos, menu dialog com Escape e retorno de foco, navegação por teclado, alt nas imagens, controles de vídeo e hierarquia de títulos. HTML verificado com pt-BR, título solicitado e um único H1. Descrição e favicon reais mantidos.

Não há legendas/transcrição fornecidas para o PodCorte; acessibilidade do conteúdo falado continua incompleta. Não se declara conformidade WCAG integral sem auditoria interativa.

## 18. Resultado dos testes

- `npm run build`: aprovado após a última alteração; compilação, TypeScript e pré-renderização concluídos.
- `npm run lint`: aprovado, sem erros ou avisos.
- Produção local em `http://localhost:3102`: HTTP 200.
- Dez imagens distintas, incluindo poster, responderam HTTP 200 através do otimizador com WebP; logo SVG respondeu HTTP 200.
- HTML: 13 elementos img, todos com alt; um H1; nenhuma âncora interna sem destino.
- Video: poster obrigatório presente, sem src inicial, preload none, MP4 com HTTP 206 para leitura parcial.

As verificações HTTP não substituem teste de reprodução e inspeção visual no navegador.

## 19. Avisos e pendências

Nenhum warning no build ou no ESLint final. Pendências: revisão visual/interativa nas seis larguras, console/hydration, reprodução do player e legendas/transcrição. O navegador conectado é necessário para concluir essa validação.

Não houve deploy, commit ou envio ao GitHub.
