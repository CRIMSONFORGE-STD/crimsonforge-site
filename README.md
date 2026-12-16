# CrimsonForge Interactive — site do estúdio

Vite + React + TypeScript. O build gera um site estático (`dist/`) em português (`/`) e inglês (`/en/`).

```
index.html            entrada em português (data-lang="pt")
en/index.html         entrada em inglês (data-lang="en")
src/
  main.tsx            monta <App> no idioma do HTML
  App.tsx             ordem das seções
  i18n/               types.ts (formato dos textos), pt.ts, en.ts
  data/links.ts       Steam, itch.io e redes sociais
  components/         Header, Hero, ForgeCanvas (brasas), Games, Studio,
                      Process, Team, Jobs, Contact, Footer
  styles/style.css    estilos
  assets/             logo
```

## Comandos

```powershell
npm install        # primeira vez
npm run dev        # http://localhost:5173 (PT) e http://localhost:5173/en/ (EN)
npm run build      # confere os tipos e gera dist/
npm run preview    # serve o dist/ localmente
```

## Como editar

- **Textos:** `src/i18n/pt.ts` e `src/i18n/en.ts`. Se faltar uma chave em um idioma, `npm run build` falha.
- **Links de redes e lojas:** `src/data/links.ts`.
- **Ordem das seções:** `src/App.tsx`.

## Pendências

- Substituir os textos entre colchetes (jogos, equipe, história, e-mails).
- Trocar os links de redes sociais, Steam e itch.io pelos reais.
- Conectar o formulário de contato a um serviço de envio (`src/components/Contact.tsx`).
- Os HTMLs têm `<meta name="robots" content="noindex, nofollow">`: remover ao publicar de verdade.
