# Portfólio — Aaron Willian

Site pessoal com meus projetos, experiência e formação, em português e inglês.

O visual segue uma linha editorial: tipografia serifada (Fraunces) para títulos, IBM Plex para texto, paleta de papel e tinta com uma única cor de destaque, e seções numeradas como numa revista. Tem tema claro e escuro.

## Tecnologias

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · next-themes

## Estrutura

- `src/data/`: todo o conteúdo do site (perfil, projetos, experiência, formação), separado por idioma
- `src/components/sections/`: uma seção da página por arquivo
- `src/app/projetos/[slug]/`: página de detalhes de cada projeto, gerada estaticamente

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.
