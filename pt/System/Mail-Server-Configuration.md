---
source: d537e9b34f
title: Configuração do servidor de e-mail
description: Configure o servidor SMTP, o remetente e a criptografia que o Datafor usa para enviar e-mails e teste a conexão antes de salvar.
---
# Configuração do servidor de e-mail

Todos os e-mails do Datafor saem pelo servidor SMTP configurado na página **E-mail**:

- assinaturas, alertas de métricas e assinaturas de relatórios paginados enviados por e-mail, e os avisos aos proprietários quando uma execução falha (veja [Entender as assinaturas e os alertas](/documentation/Subscriptions-and-Alerts/Understanding-Subscriptions-and-Alerts/));
- códigos de verificação para quem esqueceu a senha;
- códigos de verificação do autocadastro, quando ele é permitido;
- desde a versão 10.03, um aviso ao administrador quando alguém se cadastra por conta própria, com o nome de usuário, o e-mail e a hora do cadastro. Ele vai para o e-mail da conta de administrador do locatário, no idioma e no fuso horário dessa conta; se ela não tem e-mail, nenhum aviso é enviado;
- o resultado da aprovação de um envio de dados, para o usuário que enviou o arquivo.

Sem um servidor de e-mail funcionando, nada disso é enviado. Só administradores podem abrir a página.

## 1. Abrir a página E-mail

Vá a **Configurações › Notificações › E-mail**.

<div align="left"><img src="./images/settings-email.png" alt="Página de configurações de e-mail" width="80%" /></div>

## 2. Preencher as configurações

Todos os campos de **Servidor** e **Remetente** são obrigatórios.

| Seção | Campo | O que informar | Observações |
| --- | --- | --- | --- |
| Servidor | **Servidor SMTP** | Nome do host do servidor SMTP, por exemplo `smtp.example.com`. | |
| Servidor | **Porta** | Porta SMTP. Valores comuns: `25` (sem criptografia), `465` (SSL), `587` (STARTTLS). | O formulário vem com `25`. |
| Servidor | **Protocolo** | **SMTP** ou **SMTPS**. | Use o que o seu provedor de e-mail exige. |
| Servidor | **Nome de usuário** | Conta usada para entrar no servidor SMTP. | |
| Servidor | **Senha** | Senha dessa conta. | Alguns provedores exigem uma senha de aplicativo em vez da senha da caixa de e-mail. |
| Remetente | **Endereço do remetente** | Endereço que aparece como remetente, em geral a mesma caixa de **Nome de usuário**. | Precisa ser um e-mail válido (senão, aparece “O formato do e-mail está incorreto”). |
| Remetente | **Nome do remetente** | Nome que aparece como remetente. | |
| Criptografia | **Usar STARTTLS** | Marque para passar a conexão para uma criptografada com STARTTLS. | Opcional. |
| Criptografia | **Usar SSL/TLS** | Marque para conectar por SSL/TLS. | Opcional. |

## 3. Testar a conexão

Clique em **Testar conexão**, no fim das configurações de **Criptografia**.

- O teste usa os valores **que estão no formulário**, inclusive as alterações não salvas. Assim, você pode experimentar as configurações antes de salvá-las.
- Todos os campos obrigatórios precisam estar preenchidos para o teste rodar.
- O servidor envia, com esses valores, uma mensagem de teste para o **Endereço do remetente**. O resultado aparece como **Validação bem-sucedida** ou como **Falha no teste**, com o motivo devolvido pelo servidor de e-mail.

## 4. Salvar

Assim que você muda algo, uma barra no rodapé mostra o número de alterações não salvas, com **Descartar** e **Salvar**. Clique em **Salvar**; se falta um campo obrigatório, a página rola até ele. Ao sair da página com alterações não salvas, o Datafor pergunta se você quer continuar editando, descartá-las ou salvar e sair.

## 5. Solução de problemas

| Problema | Causa provável | O que fazer |
| --- | --- | --- |
| **Falha no teste** com erro de autenticação | **Nome de usuário** ou **Senha** incorretos, ou o provedor exige uma senha de aplicativo | Confira a conta e gere uma senha de aplicativo se o provedor as usa. |
| **Falha no teste** com erro de conexão ou de tempo limite | **Servidor SMTP** ou **Porta** incorretos, ou um firewall bloqueia a porta | Confira o host e a porta com o provedor e libere o tráfego de saída para essa porta. |
| Erros de SSL/TLS | As opções de criptografia não combinam com a porta | Ajuste **Usar SSL/TLS** ou **Usar STARTTLS** e **Protocolo** ao que o provedor exige para essa porta. |
| Os e-mails são bloqueados ou nunca chegam | Política de segurança do provedor | Libere para a conta o acesso SMTP ou de aplicativos de terceiros e verifique a pasta de spam do destinatário. |
