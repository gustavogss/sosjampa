# Pipeline de seguranca — SOS Jampa

Fluxo: **desenvolvimento -> homologacao -> producao**, com environments e labels de fase.

| Fase | Environment | Label | Tag | O que roda |
|---|---|---|---|---|
| Desenvolvimento | `desenvolvimento` | `fase:desenvolvimento` | `desenvolvimento-*` | TypeScript, ESLint, testes smoke (`node:test`), validacao Expo config, SAST CodeQL, SCA (Dependency Review, npm audit, Trivy) |
| Homologacao | `homologacao` | `fase:homologacao` | `homologacao-*` | Build web (`expo export`), artefato `dist`, DAST OWASP ZAP baseline sobre o build servido localmente |
| Producao | `producao` (reviewer obrigatorio) | `fase:producao` | `producao-*` / `v*` | Deploy **manual** com aprovacao no environment; sem deploy automatico |

## Gatilhos
- PR e push em `main`: desenvolvimento + homologacao (producao nunca automatico).
- Tags `desenvolvimento-*`, `homologacao-*`: fases correspondentes.
- Tag `producao-*`/`v*` ou `workflow_dispatch` com fase `producao`: job de deploy, que **para para aprovacao** do reviewer do environment `producao`.

## Deploy producao
Requer secret `EXPO_TOKEN` e perfil EAS `producao`. Sem o secret, o job apenas avisa e nao faz deploy.

## Baseline SCA
O repo nao tinha lockfile nem CI; alertas legados de dependencias sao reportados (artefatos npm audit/Trivy) sem bloquear, enquanto o Dependency Review bloqueia vulnerabilidades novas high+ em PRs. Dependabot abre PRs semanais (npm + actions).
