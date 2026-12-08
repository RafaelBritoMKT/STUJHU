# Admin StuJhu Estética

Rota: `/admin`

## Estado da prévia

A interface está funcional para aprovação visual e de fluxo. Nesta etapa, os registros ficam apenas no navegador usado para testar. Não cadastrar clientes reais antes da ativação da nuvem.

## Ativação em nuvem

1. Criar um projeto Supabase em conta sob controle da StuJhu/cliente.
2. Executar `docs/admin-supabase.sql` no SQL Editor.
3. Criar os usuários de Barbara Liecheski e Jhulliano no Supabase Auth, cada um com e-mail e senha próprios.
4. Inserir os dois usuários em `admin_profiles`, ligando `auth.users.id` ao nome e papel.
5. Criar bucket privado `clinical-photos` e aplicar políticas para usuários autenticados cadastrados em `admin_profiles`.
6. Configurar na Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
7. Trocar a camada local da prévia pelas consultas autenticadas ao Supabase e testar isolamento, fotos, backup e recuperação antes de liberar dados reais.

Nunca colocar `service_role` no navegador ou no repositório.
