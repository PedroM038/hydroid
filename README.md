# HydroID — protótipo web

Landing page e demonstração conceitual para o Hackathon Hidrogênio Brasil / 1º SBH2. A experiência apresenta o problema de continuidade informacional do hidrogênio de baixa emissão e simula identidade, proveniência, evidências, eventos e cadeia de custódia.

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O Vite exibirá o endereço local no terminal. Não há backend, banco de dados, autenticação ou integração externa.

## Validação

```bash
npm run lint
npm run typecheck
npm run build
```

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` compila o projeto e publica somente a pasta `dist` quando há um push na branch `main`.

No GitHub, acesse **Settings → Pages → Build and deployment** e selecione **GitHub Actions** como `Source`. Depois, execute o workflow **Deploy GitHub Pages** ou faça um novo push em `main`.

Para este repositório, a URL esperada é:

```text
https://pedrom038.github.io/hydroid/
```

## Estrutura

- `src/components`: capítulos narrativos e componentes interativos;
- `src/data`: unidade, atributos, evidências, eventos, rota, permissões, mercado e contexto institucional simulados;
- `src/hooks/useJourneySimulation.ts`: motor local da Live Journey;
- `src/types`: entidades conceituais tipadas;
- `src/styles`: tokens, seções, demonstração, animações e responsividade.

Todos os nomes operacionais, instalações, documentos e valores da demonstração são fictícios. A HydroID não emite certificados, não determina conformidade e não substitui processos oficiais do SBCH2.
