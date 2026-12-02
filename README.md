# Portfólio acadêmico de Aline Raquel Camargo de Oliveira

Portfólio de Desenvolvimento de Software Multiplataforma (DSM) na FATEC, atualizado até o 4º semestre de 2026. O site apresenta a trajetória nos projetos integradores, a atuação em equipes e as competências desenvolvidas nas disciplinas.

## Stack e estrutura

A aplicação usa React, TypeScript e Vite, com CSS responsivo e ESLint.

- `src/App.tsx` reúne as seções, projetos e atividades acadêmicas.
- `src/App.css` define os estilos e layouts do portfólio.
- `src/index.css` reúne os estilos globais.
- `src/assets/` e `public/` contêm os recursos visuais.
- `index.html` define o idioma e os metadados da página.

## Executar localmente

Use Node.js 24 e npm. Na raiz do repositório, execute:

```bash
npm ci
npm run dev
```

Abra a URL local exibida pelo Vite.

## Projetos integradores

| Semestre | Projeto |
| --- | --- |
| 1º | [DevsAcademy — Scrum](https://github.com/DevsScrumAcademy/1-DSM---DevsAcademy) |
| 2º | [BD Limnológico — ErrorSquad](https://github.com/ErrorSquad-ABP/ABP2-BDLimnologico) |
| 3º | [Chronos — Apontamento de Horas](https://github.com/Team-Chronos/API-DSM-3SEMESTRE-2026) |
| 4º · 2026 | [Vulture — Sistema de Monitoramento Meteorológico](https://github.com/Vulture-API/API-DSM-4SEMESTRE-2026) |

A seção de disciplinas reúne [Gestor Diário](https://github.com/AlineRaquelC/gestor-diario), exercícios de IoT com Arduino, atividades de UX/IHC e estudos de GraphQL.

## Build e deploy

```bash
npm run lint
npm run build
npm run preview
```

O build estático fica em `dist/`. Na Vercel, use o projeto existente ligado a este repositório, com preset Vite, comando de build `npm run build` e diretório de saída `dist`. Após o merge na `main`, confira no painel do projeto o deploy de produção associado ao commit e abra o domínio para verificar o conteúdo publicado.

## Autoria

Aline Raquel Camargo de Oliveira. [GitHub](https://github.com/AlineRaquelC) · [LinkedIn](https://www.linkedin.com/in/aline-oliveira-60ab6265/).
