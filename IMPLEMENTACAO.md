# STUJHU — implementação

> Histórico das rodadas anteriores. Para o estado atual, novos assets e validação final da retomada, consulte [RELATORIO-PREMIUM.md](./RELATORIO-PREMIUM.md). Os mapeamentos antigos e o poster extraído descritos abaixo foram substituídos conforme o briefing definitivo.

## Organização

- `app/page.tsx`: composição das seções, mantendo conteúdo estático no servidor.
- `app/layout.tsx`: pt-BR, metadados, favicon real, Cormorant Garamond e Manrope via next/font.
- `app/globals.css`: identidade, layouts, transições, breakpoints em 700/1100px e reduced motion.
- `components/`: Header, Hero, Manifesto, Professional, Services, Experience, PodCorte, Stories, Booking, Footer, Preloader, CustomCursor, Motion e utilitários em ui.tsx.
- `hooks/useLenis.ts`: integração Lenis/GSAP, ticker compartilhado e navegação por âncoras.
- `hooks/useReducedMotion.ts`: preferência do sistema com assinatura de alterações e snapshot seguro para SSR.
- `lib/assets.ts`: caminhos originais e URLs de navegação/agendamento.

Somente Lenis foi adicionado. ScrollTrigger já integra o pacote GSAP. O favicon padrão do scaffold (`app/favicon.ico`) foi removido para não concorrer com o SVG real configurado em metadata. Nenhum arquivo de `public/assets` foi alterado.

## Assets e movimento

| Seção | Arquivo original | Movimento |
| --- | --- | --- |
| Preloader/Header/Footer | STYHU_logo_branca_transparente.svg | Preloader de 1,25 s; header reduz altura e ganha fundo no scroll |
| Hero | FOTO PROF 1 (8).png | Clip-path, linhas sequenciais, texto e CTAs; scale 1–1,05 e deslocamento sutil no desktop |
| Manifesto | FOTO PROF 1 (1).jpg | Linhas com máscara vertical, fotografia lateral e pin de 440px no desktop |
| Profissional | FOTO CLIENTE (3).png | Imagem revelada, nome por máscaras, descrição e parallax discreto |
| Serviços | Sem fotografia | Título por máscara; linhas, setas e texto reagem ao hover |
| Experiência | FOTO PROF 1 (1).jpg; FOTO CLIENTE (4).png; FOTO CLIENTE (5).png | Scroll horizontal controlado, pin limitado e scale interno; também aceita arraste e teclado |
| PodCorte | PODCORTE.STUJHU.mp4 | Player cresce de 0,96 a 1, fundo escurece, botão aparece depois |
| Histórias | FOTO CLIENTE (1).jpg | Título por máscara e imagem revelada |
| Agendamento | FOTO PROF 1 (12).jpg | Foto revelada lateralmente e título por máscara |
| Footer | STYHU_logo_branca_transparente.svg | Sticky atrás do main, revelado ao subir o agendamento |
| Favicon | STYHU_logo_circular_sem_borda_verde FAVICON.svg | Sem alterações no SVG |

Os espaços são codificados com `encodeURIComponent`. Os parênteses permanecem literais, pois a versão instalada do Next retorna 404 para `%28`/`%29` nessas rotas públicas. Foram testadas URLs originais e o otimizador de imagens.

## Responsividade e acessibilidade

Até 1099px, não há pin, scrub ou parallax de scroll; a galeria usa swipe nativo/scroll-snap. No celular, a foto do Hero fica acima da composição textual, os demais blocos têm enquadramentos e proporções próprios. Permanecem máscaras de texto/imagem e scale de entrada curto.

O menu usa dialog modal nativo: contenção de foco, fechamento com Escape, retorno ao botão e bloqueio do scroll de fundo. Há link para pular navegação, foco visível, landmarks, alt descritivo, um H1 e links reais. A galeria desktop aceita setas, Home/End e arraste por mouse. O cursor decorativo não remove o cursor nativo nem intercepta cliques.

Com `prefers-reduced-motion: reduce`, Lenis é destruído, contextos GSAP são revertidos e não são recriados: sem preloader, cursor, pin, parallax ou scrub. O conteúdo permanece visível, a galeria continua nativa e o footer entra no fluxo normal. Mudanças da preferência durante a sessão são acompanhadas.

## Vídeo e performance

O vídeo não tem src no HTML inicial e usa preload none. O MP4 é solicitado somente após PLAY. O poster estático real é carregado com Next/Image e lazy loading. O poster permanece até o evento playing para evitar flashes de um frame ruim durante o carregamento. Nenhum áudio toca sem clique. Após PLAY, os controles nativos ficam disponíveis para pausa, volume e navegação. Falhas apresentam mensagem funcional e o link real do YouTube permanece disponível.

Next/Image usa preload apenas no Hero, tamanhos responsivos, lazy loading nas outras fotos e qualidade 85 autorizada em next.config.ts. Os originais permanecem intactos; a otimização é feita pelo Next em tempo de execução. Proporções de imagens e vídeo são reservadas para evitar deslocamentos de layout.

## Conteúdo e pendências

- Nota 5,0 e 92 avaliações são os valores fornecidos no briefing, sem consulta em tempo real ao Google.
- Não foram criados reviews, nomes de clientes, preços ou biografia. O centro de Histórias usa a frase institucional fornecida; não há setas sem conteúdo adicional.
- O CTA opcional de biografia foi omitido, pois não há história/página fornecida.
- Não foram fornecidas legendas/transcrição do PodCorte. Os controles são acessíveis; a acessibilidade do conteúdo falado ainda depende desse material.
- A extensão de navegador ficou indisponível durante esta execução. Revisão visual interativa em desktop/mobile e verificação de console/hydration precisam ser concluídas quando a conexão estiver disponível.
- O npm informou um script pendente de aprovação no pacote preexistente unrs-resolver. Nenhuma lib visual adicional foi instalada.

## Execução

Validação final: build de produção e TypeScript concluídos com sucesso; ESLint sem erros ou avisos. A rota inicial retorna HTTP 200. As sete fotografias distintas utilizadas responderam HTTP 200 através do otimizador Next/Image, a logo respondeu HTTP 200 e todas as âncoras internas possuem destino. O HTML contém um H1 e alt em todas as imagens. O MP4 aceita requisições parciais (HTTP 206). Essas verificações não substituem a revisão visual e de interação pendente.

`npm run dev` inicia desenvolvimento; `npm run build` valida a produção; `npm run lint` executa ESLint. Após build, `npm run start -- --port 3100` disponibiliza a revisão em http://localhost:3100.

Não houve commit, envio ao GitHub ou deploy.

## Rodada de fotos, mídia e acabamento

- Hero desktop: retrato em janela 3:4, largura máxima 600px limitada também pela altura da tela; margem à direita, contraste/saturação discretos e integração ao preto por overlays. Foto original preservada.
- Profissional: largura máxima 460px no desktop, proporção 3:4, tratamento leve de contraste e borda champagne discreta, sem imagem secundária adicional.
- Experiência desktop: janelas verticais de 210–360px, antes 44vw com crop horizontal. Imagens seguem 3:4, com espaçamento editorial, segundo quadro deslocado 18px e enquadramentos individuais. Scroll horizontal existente foi mantido. Mobile continua com swipe nativo.
- Agendamento: retrato limitado a 340px, fundo oliva/grafite mais profundo, fotografia dessaturada e sombreada com integração gradual na base. Ajuste de composição da frase sem alterar o texto.
- PodCorte: player limitado a 960px, título e espaçamentos menores. Botão PLAY reposicionado no canto inferior esquerdo para preservar o rosto no poster. Tratamento afeta apenas o poster, sem filtros no vídeo em reprodução.
- Poster: `public/assets/video/PODCORTE.STUJHU.poster.jpg`, extraído em aproximadamente 32 segundos do MP4 original com Windows MediaComposition. Foram comparados frames em 4, 12, 22 e 32 segundos. O escolhido mostra cliente sorrindo durante atendimento, sem lettering incorporado. JPEG 1276 × 718, 54.525 bytes, qualidade 82 via Sharp já instalado. Sem IA, imagens externas ou alteração do vídeo original. Contraste, saturação e sombreado adicionais são CSS.
- Acabamento: linhas champagne/bronze envelhecido em baixa intensidade, grafite, realces estáticos de 1px, estrelas e setas em bronze discreto; sem brilho animado ou filtros pesados.
- `sizes` atualizado no Hero, Profissional, Experiência, Agendamento e poster. O Hero continua sendo a única foto com preload. Nenhuma dependência adicionada.
- Arquivos alterados nesta rodada: `app/globals.css`, `components/Hero.tsx`, `components/Professional.tsx`, `components/Experience.tsx`, `components/Booking.tsx`, `components/PodCorte.tsx`, `lib/assets.ts` e este documento. Criado apenas o poster derivado do vídeo.
- Validação: build e TypeScript aprovados, ESLint sem avisos; todas as imagens usadas, incluindo poster, retornam HTTP 200 pelo Next/Image, com WebP negociado via Accept. HTML inicial do vídeo confirmado sem src e com preload none. Navegador conectado ainda indisponível; revisão visual interativa permanece pendente.
