# Job Application Tracker

Domínio TypeScript para organizar candidaturas, etapas, follow-ups e prioridade de vagas.

Este repo é um mini produto pensado para quem está buscando emprego: acompanhar vaga, empresa, etapa, currículo enviado, próximo follow-up e status. A versão pública usa dados fake e foca em regra de negócio testável.

## O que este projeto demonstra

- Modelagem de produto simples e útil.
- Regras de pipeline e follow-up.
- Priorização por etapa, prazo e aderência.
- Código que pode virar API, app Next.js ou automação.
- Atenção ao momento real de quem procura vaga.

## Rodando

```bash
npm install
npm run build
npm test
```

## Exemplo

```ts
import { getApplicationBoard } from './src/board.js';

const board = getApplicationBoard(applications, new Date('2026-06-14'));
console.log(board.needsFollowUp);
```

## Roadmap

- [ ] UI em Next.js.
- [ ] Importação CSV/Google Sheets.
- [ ] Lembretes de follow-up.
- [ ] Score ATS por vaga usando `ats-resume-analyzer`.
- [ ] Exportação para Markdown.

