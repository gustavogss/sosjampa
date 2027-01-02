# Observabilidade e dashboards

## Dashboards (fonte da verdade por fase)
| Fase | Dashboard | O que olhar | Alerta |
|---|---|---|---|
| Desenvolvimento | GitHub Actions > Pipeline (jobs [DEV]) + Step Summary | lint/typecheck/testes, duração, flaky | PR vermelho > 1 dia |
| SAST | Security and quality > Code scanning (CodeQL) | alertas novos high/critical | novo high/critical |
| SCA | Security > Dependabot alerts + job [SCA] | CVEs, PRs de update | critical sem PR |
| DAST | Artefato zap-report do job [DAST] (homologação) | findings ZAP baseline | high novo |
| Homologação | Actions (environment homologacao) + EAS builds canal homologacao | build APK, smoke, erros | deploy falhou |
| Produção/Deploy | Actions (environment producao) + EAS canal producao + Play Console | AAB, rollout, Android vitals (crash/ANR) | crash-free < 99% |
| Backend | Supabase Dashboard (logs, API, DB, Auth) | latência, 5xx, conexões | 5xx > 1% / 15min |
| App (TODO) | Sentry ou EAS Insights — ainda não instrumentado | crashes JS/nativos por versão | spike pós-release |

Links: https://github.com/gustavogss/sosjampa/actions · /security · /insights (trocar base se o repo mudar de dono).

## Convenções
- Todo job da pipeline tem prefixo de fase: [DEV], [SAST], [SCA], [DAST], [HOMOLOGACAO], [PRODUCAO/DEPLOY].
- Step Summary de cada run lista fase, ref/tag, SHA e links de artefatos (dashboard rápido no próprio run).
- Artefatos: zap-report (DAST). Retenção padrão do GitHub; exportar relatório de release para a tag.
- Logs sem PII: nunca logar nome/CPF/endereço de famílias; usar IDs internos.
- Health: smoke pós-deploy em homologação/produção (pipeline) + uptime externo TODO (ex.: UptimeRobot/Better Stack na URL pública).

## Métricas mínimas por release
- Pipeline: taxa de sucesso, tempo até verde, testes (total/falhas).
- Segurança: CodeQL high/critical abertos, Dependabot critical/high, ZAP high.
- Produto: crash-free sessions, ANR, instalações/atualizações (Play Console), erros Supabase 5xx.

## TODO de instrumentação
- [ ] Sentry (DSN por ambiente via EAS/GitHub secrets) com release = tag producao/vX.Y.Z
- [ ] Uptime check externo + canal de alerta (e-mail/Telegram) para homologação e produção
- [ ] Dashboard único (Grafana/planilha) consolidando Actions + Play vitals + Supabase, se a operação crescer
