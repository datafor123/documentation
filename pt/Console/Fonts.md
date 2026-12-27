---
source: a57f8b8dba
title: Fontes de texto
description: Defina a fonte da interface, a fonte padrão dos relatórios novos e de um relatório e a fonte dos elementos de um gráfico, e saiba o que o Datafor usa quando uma fonte não está instalada.
---

# Fontes de texto

As fontes são definidas em quatro lugares. A da interface e as dos relatórios não dependem uma da outra.

| Fonte | Onde | Vale para |
| --- | --- | --- |
| Fonte da interface | **Configurações › Geral › Marca › Básico › Fonte da interface** | Só os textos do console e do editor |
| Padrão dos relatórios novos | **Configurações › Geral › Configuração do sistema › Fonte padrão dos relatórios** | Relatórios criados a partir daí; a fonte é gravada na primeira vez em que são salvos |
| Fonte padrão do relatório | Editor de relatórios → **Página › Estilo › Fonte padrão do relatório** | Todos os elementos daquele relatório sem fonte própria, inclusive as dicas |
| Fonte do elemento | **Estilo** de um componente → qualquer controle **Fonte** | Um título, rótulo, legenda, eixo ou estilo de célula |

O Datafor não inclui arquivos de fontes. Uma fonte só é usada se está instalada no computador de quem vê; se não está, entra a próxima da lista de alternativas embutida, que termina nas fontes sem serifa e chinesas do sistema. Por isso, o mesmo relatório pode ficar um pouco diferente no Windows e no macOS.

## Fonte da interface

1. Abra **Configurações › Geral › Marca**, seção **Básico**.
2. Escolha uma fonte em **Fonte da interface** e clique em **Salvar**. Os outros usuários a veem depois de atualizar a página.

A fonte da interface só vale enquanto **Usar marca personalizada** está ativo; sem isso, o console e o editor usam as fontes padrão do produto. Com a marca personalizada ativa, ela vale também para a página de login e para o visualizador de relatórios paginados. Na lista, cada fonte aparece desenhada com o próprio tipo e com a indicação **Padrão do sistema**, **Incluída no Windows**, **Incluída no macOS**, **Incluída no Windows e no macOS** ou **Precisa ser instalada**. Se a fonte não está instalada no computador de quem vê, são usadas fontes parecidas do sistema.

A lista depende do idioma da interface: as fontes de chinês simplificado, chinês tradicional e japonês só aparecem nesses idiomas. Uma fonte digitada à mão em versões anteriores é mantida até você escolher outra; não é mais possível digitar nomes novos.

## Fonte padrão dos relatórios novos

Em **Configurações › Geral › Configuração do sistema › Relatórios › Fonte padrão dos relatórios**, escolha uma fonte ou **Padrão do sistema**. Os relatórios novos gravam essa fonte na primeira vez em que são salvos; mudá-la depois não altera os que já existem. Veja [Configuração do sistema](/documentation/System/System-Configuration/).

## Fonte padrão do relatório

1. Abra o relatório no editor e clique em uma parte vazia da tela.
2. Em **Estilo**, expanda **Fonte padrão do relatório** e escolha **Padrão do sistema** ou uma fonte da lista. Os elementos sem fonte própria mudam na hora.
3. Salve o relatório. A fonte acompanha o relatório quando ele é copiado, exportado ou importado.

Na interface em inglês, a lista oferece Segoe UI, Arial, Calibri, Tahoma, Verdana, Trebuchet MS, Helvetica Neue e Roboto; nas interfaces em chinês e japonês entram também as fontes desses idiomas.

::: details Ao abrir relatórios feitos antes da versão 10.00
- As opções *Follow interface font* e *Other local font* foram removidas. Os relatórios que não tinham uma fonte gravada, ou que seguiam a da interface, agora usam **Padrão do sistema**.
- Uma fonte digitada à mão continua valendo e aparece como um item a mais na lista.
:::

## Fonte do elemento

Em **Estilo**, todo controle de fonte de um componente começa em **Padrão (nome da fonte)**, a fonte padrão do relatório em vigor. Escolha uma fonte para trocá-la só naquele elemento ou **Padrão** para voltar a herdar. As fontes com serifa, como SimSun e Times New Roman, e as monoespaçadas, como Consolas, só são oferecidas aqui.

## Veja também

- [Identidade visual (white label)](/documentation/Console/Branding/)
- [Configurações da página](/documentation/Visualization/Size-Display/)
