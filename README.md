<p align="center">
  <img src="src/assets/logo-crimsonforge.jpg" alt="Logo da CrimsonForge Interactive" width="160">
</p>

<h1 align="center">CrimsonForge Interactive</h1>

<p align="center">
  Site oficial do estúdio de jogos digitais CrimsonForge Interactive.
</p>

<p align="center">
  <a href="https://crimsonforge-site-fdav.netlify.app/"><strong>Acessar o site</strong></a>
  ·
  <a href="https://crimsonforge-site-fdav.netlify.app/en/">English version</a>
  ·
  <a href="https://www.instagram.com/crimsonf0rg3">Instagram</a>
</p>

## Sobre o site

- Apresenta os jogos, o estúdio, o processo de criação e a equipe
- Traz as seções de vagas e contato
- Disponível em português e inglês, com aviso de privacidade

## Tecnologias

[Vite](https://vite.dev), [React](https://react.dev) e [TypeScript](https://www.typescriptlang.org), publicado no [Netlify](https://www.netlify.com). As fontes são servidas pelo próprio site.

## Rodando localmente

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # confere os tipos e gera dist/
```

O formulário de contato usa um serviço externo, configurado pelas variáveis descritas em [`.env.example`](.env.example).

## Editando o conteúdo

| O que mudar | Onde |
|---|---|
| Textos em português e inglês | `src/i18n/pt.ts` e `src/i18n/en.ts` |
| E-mail, redes sociais e lojas | `src/data/links.ts` |
| Fotos da equipe | `src/data/teamPhotos.ts` |
| Ordem das seções | `src/App.tsx` |

---

© 2026 CrimsonForge Interactive. Todos os direitos reservados.
