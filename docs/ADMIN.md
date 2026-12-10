# Admin StuJhu Estética

Rota: `/admin`

## Estado atual

Supabase conectado pela integração da Vercel ao projeto `stujhu`
(projeto Supabase StuJhu, ref `tcbgljszliyiyxncikjp`, organização Rafael
Free, região us-west-2). Variáveis sincronizadas em Production e Preview.

Por decisão do Brito, a entrada continua por perfil (Barbara, Jhulliano e
acessos criados), sem login real. Quem tiver o link do Admin consegue
entrar em um perfil sem senha. Senhas opcionais criadas dentro do Admin
são apenas uma barreira local de interface, não autenticação de verdade.

## Arquitetura de dados

- Tabela `public.admin_state` (ver `docs/admin-supabase.sql`):
  - linha `accounts`: acessos/perfis criados;
  - linha `original`: dataset compartilhado de Barbara e Jhulliano;
  - uma linha por acesso novo (id do acesso): dataset isolado, nasce em branco.
- O dataset completo do Admin (procedimentos, clientes, sessões,
  agendamentos, pacotes, pagamentos e fotos comprimidas em data URL)
  fica em JSONB, com `version` para controle de concorrência entre aparelhos.
- O navegador chama apenas `/api/admin/state` (Next.js, server-side).
  Essa API usa `SUPABASE_SERVICE_ROLE_KEY`/`SUPABASE_SECRET_KEY` somente
  no servidor. Nenhuma chave secreta vai para o navegador ou repositório.
- RLS ligado em `admin_state`, sem policies para `anon`/`authenticated`
  e com grants revogados: acesso direto ao banco com anon/publishable
  key não lê nem escreve.
- Bucket privado `clinical-photos` criado sem policies públicas,
  reservado para uma etapa futura de fotos fora do JSONB.
- Sem conexão com a nuvem, o Admin usa o cache local do aparelho e
  volta a sincronizar quando a API responder.

## Limites conhecidos

- Cada salvamento envia o dataset inteiro; o limite prático é o corpo
  da requisição na Vercel (API rejeita acima de ~4 MB). Fotos são
  comprimidas no navegador, mas muitos clientes com fotos vão exigir
  migrar as imagens para o bucket `clinical-photos`.
- Plano Free do Supabase: 500 MB de banco, pausa após inatividade.
- Sem login real, a proteção é o sigilo do link. Para dados reais em
  produção definitiva, ativar Supabase Auth com e-mails próprios e
  policies por usuário.

## Exportação/migração

Os dados podem ser exportados depois (dump do Postgres + arquivos do
Storage) e importados em outra conta/projeto, reconfigurando chaves,
variáveis na Vercel e permissões.
