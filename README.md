# CrimsonForge Interactive — site do estúdio

Site estático (HTML, CSS e JS puros, sem build) em português e inglês.

```
site/
  index.html        versão em português
  en/index.html     versão em inglês
  css/style.css     estilos compartilhados
  js/forge.js       animação de brasas e faíscas (canvas)
  js/form.js        formulário de contato (ainda não envia nada)
  assets/           logo
```

## Rodar localmente

```powershell
npx --yes http-server site -p 5173 -c-1
```

Abra http://localhost:5173 (português) ou http://localhost:5173/en/ (inglês).

## Pendências

- Substituir os textos entre colchetes (jogos, equipe, história, e-mails).
- Trocar os links de redes sociais, Steam e itch.io pelos reais.
- Conectar o formulário de contato a um serviço de envio.
- As páginas têm `<meta name="robots" content="noindex, nofollow">`: remover ao publicar de verdade.
