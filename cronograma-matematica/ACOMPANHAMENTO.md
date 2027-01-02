# Acompanhamento de estudantes

O cronograma permanece no GitHub Pages. O projeto Firebase foi criado no plano Spark, sem Analytics e com banco Firestore Standard em São Paulo. O módulo de acompanhamento fica invisível e não carrega nenhum SDK externo quando `study-sharing-config.mjs` contém `firebaseConfig = null`.

## Procedimento de configuração e manutenção
1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/), no plano Spark, sem ativar Analytics, sem cobrança ou upgrade.
2. Registre um aplicativo Web. Em Authentication, habilite **E-mail/senha** e a confirmação de e-mail; adicione `cedrikmarcos.github.io` aos domínios autorizados. Não habilite autenticação anônima. Adote uma política de senha adequada e proteção contra enumeração de e-mail.
3. Crie Cloud Firestore em modo produção. Instale as regras de `firestore.study.rules` **antes de habilitar o site**; não use regras abertas. Se o projeto contiver outras aplicações, integre cuidadosamente as regras e teste os caminhos afetados em vez de substituir o conjunto existente.
4. Copie somente a configuração Web pública (apiKey, authDomain, projectId, appId etc.) para `study-sharing-config.mjs`. Não inclua credenciais de conta de serviço, tokens de administração ou segredos no GitHub.
5. Crie/verifique a própria conta na aplicação em ambiente de teste; pelo console do proprietário, crie o documento `studyAdmins/{UID-da-conta-do-Marcos}` (pode conter `role: "admin"`). Não conceda papel pelo nome ou e-mail digitado pelo estudante. Quem é administrador não pode usar a interface para criar outros administradores.
6. Valide com contas de teste A, B e administrador em ambiente de teste: login/verificação/redefinição, funcionamento offline/sem conta, opt-in explícito, exclusão de dados, guarda do progresso local, recusa de acesso e escrita cruzados, negação de consultas por alunos ou usuários não autenticados, negação de criação de papel admin via cliente, acesso admin aos relatórios, limites do dia 25/26, uso mobile/desktop. Use o emulador do Firestore para testar também as regras, e a configuração real para o fluxo de e-mail. Remova as contas e dados de teste. O painel mostra até 100 contas recentes por consulta.
7. Só depois configure o ambiente publicado e faça revisão/merge. O proprietário deve revisar o aviso de privacidade, contato para solicitações, período de retenção apropriado e termos do provedor antes de ativar para terceiros.

## Dados e limites
Não coleta IP, localização, respostas individuais, cliques, nem dados de visitantes anônimos. Nenhuma informação de estudo é enviada até consentimento expresso na sessão autenticada e confirmada por e-mail. O serviço de autenticação processa e-mail/senha; a senha não é salva no Firestore. Um documento privado por participante mantém e-mail, resumo por dia e horário do servidor da última sincronização. As métricas usam somente as listas atuais, não as antigas de treino. A consolidação entre dispositivos usa o maior número de respostas e tempo em minutos inteiros por dia, sem somar tentativas; para acertos usa uma lista finalizada com o maior número de itens avaliados. Não restaura as respostas em outros dispositivos. São indicadores informados pelo próprio navegador, não garantia de estudo ativo ou nota oficial. Ativar em dispositivo compartilhado exige nova autorização explícita; não importar histórico de outra pessoa. Sair interrompe novas sincronizações naquela sessão; excluir dados compartilhados remove o documento da conta sem apagar o histórico local. Dados podem permanecer no serviço de autenticação até exclusão da conta. Sem gravação em logs de visitantes ou Analytics.

Referências oficiais:
- https://firebase.google.com/docs/auth/web/password-auth
- https://firebase.google.com/docs/rules/rules-and-auth
- https://firebase.google.com/docs/firestore/security/rules-conditions
- https://firebase.google.com/docs/projects/billing/firebase-pricing-plans

Verificação: testes locais do cálculo de progresso e regras do Firestore no emulador, incluindo gravação em transação, acesso cruzado negado, administrador, exclusão e limites de Cálculo. A política de senha no console permanece a padrão; o formulário requer pelo menos oito caracteres.
