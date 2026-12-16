# CrimsonForge Interactive — site do estúdio

Vite + React + TypeScript. O build gera um site estático (`dist/`) em português e inglês, com aviso de privacidade.

| Página | Português | Inglês |
|---|---|---|
| Início | `/` (`index.html`) | `/en/` (`en/index.html`) |
| Privacidade | `/privacidade/` | `/en/privacy/` |

```
src/
  main.tsx            monta <App> no idioma e na página indicados pelo HTML (data-lang, data-page)
  App.tsx             ordem das seções
  routes.ts           links relativos entre páginas e idiomas
  i18n/               types.ts (formato dos textos), pt.ts, en.ts (inclui o aviso de privacidade)
  data/links.ts       e-mail do estúdio, Steam, itch.io e redes sociais
  lib/contact.ts      envio do formulário de contato
  components/         Header, Hero, ForgeCanvas (brasas), Games, Studio, Process,
                      Team, Jobs, Contact, Privacy, Footer
  styles/style.css    estilos
  assets/             logo
```

As fontes (Big Shoulders Display e Manrope) vêm do pacote `@fontsource` e são servidas pelo próprio site: nenhuma requisição ao Google.

## Comandos

```powershell
npm install        # primeira vez
npm run dev        # http://localhost:5173
npm run build      # confere os tipos e gera dist/
npm run preview    # serve o dist/ localmente
```

## Como editar

- **Textos:** `src/i18n/pt.ts` e `src/i18n/en.ts`. Se faltar uma chave em um idioma, `npm run build` falha.
- **E-mail, redes e lojas:** `src/data/links.ts`.
- **Ordem das seções:** `src/App.tsx`.

## Formulário de contato

O site é estático, então o formulário envia para um serviço de recebimento de formulários (Web3Forms, Formspree, Getform...). Configure duas variáveis de ambiente:

- `VITE_CONTACT_ENDPOINT`: endereço do serviço.
- `VITE_CONTACT_ACCESS_KEY`: chave de acesso, se o serviço exigir.

No computador, copie `.env.example` para `.env.local` (ignorado pelo git). No site publicado, defina as mesmas variáveis no painel da hospedagem **antes do build**, porque elas são embutidas no código. Sem `VITE_CONTACT_ENDPOINT`, o envio falha e o visitante vê o e-mail do estúdio.

Se trocar de serviço, atualize o trecho "Com quem compartilhamos" do aviso de privacidade.

## Hospedagem (Netlify)

O `netlify.toml` já define o build (`npm run build`), a pasta publicada (`dist`), o Node 22 e cabeçalhos de segurança. No Netlify: **Add new site → Import an existing project**, escolha o repositório no GitHub e a branch `main`; as configurações são lidas do arquivo. Depois, em **Site configuration → Environment variables**, cadastre `VITE_CONTACT_ENDPOINT` (e `VITE_CONTACT_ACCESS_KEY`, se houver) e refaça o deploy. Cada push na `main` publica sozinho.

## Pendências

- Definir o serviço do formulário (variáveis acima) e o domínio próprio.
- Links reais de X, YouTube, Discord, Steam e itch.io: em `src/data/links.ts`, troque `href: null` pelo endereço (enquanto for `null`, o site mostra "Em breve").
- Arte do jogo, frases e fotos da equipe.
- Revisar o aviso de privacidade com alguém da área jurídica antes de divulgar o site.
