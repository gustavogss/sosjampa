# Play Store — preparação (sem publicar)

Status: rascunho para revisão. Nada aqui publica o app. O perfil EAS producao gera AAB (app-bundle) e o submit fica em track internal com releaseStatus draft.

## Identidade
- Nome: SOS Jampa
- Pacote Android: com.gsolucoesapps.sosjampa (app.json)
- Versão: 1.0.0 / versionCode inicial: 1 (autoIncrement no perfil producao)
- Categoria sugerida: Social (alternativa: Estilo de vida) — confirmar no Play Console
- Idioma principal: pt-BR

## Listing (pt-BR)
- Título (30): SOS Jampa
- Descrição curta (80): Ajuda emergencial e doações em João Pessoa: famílias, mantimentos e relatórios.
- Descrição completa: Plataforma open source de gestão humanitária e ajuda emergencial em João Pessoa/PB. Organize doações e mantimentos, acompanhe famílias atendidas, registre ocorrências e gere relatórios para voluntários e órgãos públicos. Feito para resposta rápida em emergências, com cadastro de necessidades, pontos de coleta e acompanhamento das entregas.
- Palavras-chave: ajuda emergencial, doações, João Pessoa, voluntariado, assistência social

## Permissões Android (justificativa p/ revisão)
| Permissão | Uso | Obrigatória |
|---|---|---|
| CAMERA | fotografar ocorrências/doações | não, sob demanda |
| RECORD_AUDIO | áudio/vídeo de ocorrência (expo-camera) | não, sob demanda |
| READ_EXTERNAL_STORAGE / WRITE_EXTERNAL_STORAGE | anexar imagens (legado) | revisar: remover se só usar photo picker |
| VIBRATE | alertas locais | não |
Sem localização em background, sem SMS/chamadas, sem contatos. Revisar duplicidades removidas do app.json neste PR.

## Privacidade / Data safety (rascunho — validar com o backend real)
- Coleta provável: conta (nome/e-mail), dados de famílias/ocorrências inseridos pelo operador, fotos anexadas, logs técnicos.
- Compartilhamento: nenhum para publicidade; dados operacionais apenas com a equipe/órgão responsável.
- Criptografia em trânsito: HTTPS (Supabase). Exclusão: canal a definir (TODO: e-mail do responsável/DPO).
- Política de privacidade: publicar docs/PRIVACIDADE.md em URL pública HTTPS antes do submit (TODO: URL final; GitHub raw não é ideal).
- Público-alvo: adultos/operadores; não direcionado a crianças. Classificação indicativa: preencher questionário IARC.

## AAB
1. eas build --platform android --profile producao (gera .aab assinado via EAS credentials)
2. Conferir versionCode maior que o anterior e targetSdk exigido pelo Play no ano do envio.
3. eas submit --platform android --profile producao (internal + draft; promoção manual no Console)

## Checklist pré-publicação
- [ ] Conta Play Console + taxa + verificação de identidade
- [ ] Política de privacidade em URL pública e e-mail de contato
- [ ] Ícone 512x512, feature graphic 1024x500, screenshots telefone (mín. 2)
- [ ] Data safety + classificação IARC + público-alvo + anúncios (declarar sem anúncios se for o caso)
- [ ] Teste interno (internal track) com testadores reais; corrigir crashes (Android vitals)
- [ ] Revisar permissões no AAB final (bundletool/Play Console) e remover as não usadas
- [ ] Segredos só em GitHub Environments/EAS secrets, nunca no repo
- [ ] Promoção internal -> produção manual, com tag producao/vX.Y.Z
