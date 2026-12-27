---
source: c8850b0d78
title: Formatação condicional
description: Pinte as células de uma tabela conforme o valor, com gradientes ou regras, destaque linhas inteiras e acrescente barras de dados e ícones às medidas de Tabela, Tabela dinâmica e Tabela Pai-Filho.
---

# Formatação condicional

A formatação condicional muda a aparência de uma célula conforme o valor dela. Nas medidas de **Tabela**, **Tabela dinâmica** e, desde a versão 10.03, **Tabela Pai-Filho**, há quatro tipos, todos no menu do campo da medida (**Dados › Campos › ⋮**). Como a tabela pai-filho compara as linhas está descrito em [Tabela pai-filho](/documentation/Visualization/Parent-Child-Table/#colors-data-bars-and-icons); a Tabela hierárquica não tem esses tipos.

| Item | Resultado |
| --- | --- |
| **Cor da fonte** | Colore o texto. |
| **Cor de fundo** | Preenche a célula ou a linha inteira. |
| **Barras de dados** | Desenha sob o número uma barra proporcional ao valor. |
| **Ícones** | Mostra uma seta, bandeira, estrela ou outro ícone escolhido por regras. |

![Barras de dados em Net Sales, ícones em Gross Margin Rate e fundo na linha inteira onde Order Count passa de 3.000](./Table/images/table-cell-elements.png)

As tabelas hierárquicas não têm formatação condicional. Gráficos, mapas, a árvore de decomposição e os cartões de KPI colorem os dados com o mesmo editor de regras, no painel **Estilo**.

As quatro janelas começam com **Ativar** e terminam com **Aplicar**, **OK** e **Cancelar**. Se você clicar em **Cancelar** depois de **Aplicar**, voltam as configurações de quando a janela foi aberta.

## Cor da fonte e Cor de fundo

![Cor de fundo com um gradiente](./images/conditional-gradient-dialog.png)

| Configuração | Opções |
| --- | --- |
| **Estilo de formato** | **Gradiente**: cores ao longo de uma escala. **Regras**: uma cor por faixa de valores. |
| **Aplicar a** | **Somente valores** (padrão), **Valores e totais**, **Somente totais**. Os gradientes sempre se aplicam só aos valores. |
| **Baseado em** | A medida que decide a cor. O padrão é a medida da própria coluna; escolha outra para colorir esta coluna conforme ela. |
| **Valores vazios** | **Não formatar** (padrão), **Como 0** ou **Cor específica**. |
| **Âmbito** (só em regras) | **Esta coluna** ou **Linha inteira**. |

### Gradiente

- Defina **Mínimo** e **Máximo**: **Valor mais baixo** / **Valor mais alto** (dos dados), um **Número** fixo ou uma **Porcentagem** do intervalo. Cada ponta tem uma cor.
- Para uma escala de três cores, ative **Adicionar uma cor intermediária**; o ponto médio fica, por padrão, no meio do intervalo.
- **Predefinição** preenche as cores: sequenciais (Azuis, Verdes, Laranjas, Roxos) ou divergentes (Vermelho–azul, Laranja–roxo, Marrom–azul-petróleo, Rosa–verde), estas com uma cor intermediária.

Quando as pontas vêm dos dados, as cores se distribuem pelos valores que os filtros deixam passar, e a mesma cor pode representar valores diferentes de uma seleção para outra. Se uma cor deve sempre significar o mesmo valor, use números fixos. Os valores além de uma ponta fixa recebem a cor dessa ponta.

### Regras

![Regras com Âmbito definido como Linha inteira](./images/conditional-rules-whole-row.png)

- Clique em **Nova regra**. Cada regra é lida assim: *Se o valor [é maior que] [3000] [Número] e [é menor que] [ ] então [cor]*. Cada limite é um **Número** ou uma **Porcentagem** do intervalo entre o valor mais baixo e o mais alto.
- Quando duas regras se sobrepõem, vale a primeira. Um ícone de aviso marca a regra que se sobrepõe a uma anterior; use as setas para mudar a ordem. **Inverter ordem das cores** troca as cores de cima para baixo.
- **Cor dos demais valores** (desativada por padrão) colore os valores que não se encaixam em nenhuma regra.
- O limite 0 é um limite de verdade: *maior que 0* não inclui valores negativos.

**Linha inteira** colore todas as células da linha, inclusive as das colunas de dimensão, quando o valor atende à regra. Uma regra *Esta coluna* da própria célula prevalece sobre uma regra de linha inteira. As cores de linha inteira valem nas linhas de detalhe, não nos subtotais e totais.

Sobre um fundo colorido sem regra de fonte, o texto fica branco quando isso facilita a leitura.

## Barras de dados

![Janela Barras de dados](./images/conditional-data-bars-dialog.png)

- **Mínimo** e **Máximo**: **Valor mais baixo** / **Valor mais alto** ou um **Número** ou uma **Porcentagem** fixos.
- Quando todos os valores têm o mesmo sinal, as barras partem do 0. Com valores positivos e negativos, o 0 vira o eixo: as barras positivas vão para a direita e as negativas para a esquerda, com a **Cor da barra positiva** e a **Cor da barra negativa**.
- **Mostrar apenas a barra** oculta o número, que continua aparecendo na dica.
- **Direção da barra**: **Da esquerda para a direita** ou **Da direita para a esquerda**.

As barras só são desenhadas nas linhas de detalhe.

## Ícones

![Janela Ícones com as três regras padrão](./images/conditional-icons-dialog.png)

- **Conjunto de ícones**: **Setas**, **Triângulos**, **Círculos**, **Marcas de verificação**, **Bandeiras** ou **Estrelas**.
- **Posição do ícone**: **À esquerda do valor**, **À direita do valor** ou **Apenas ícone**.
- As regras padrão dividem o intervalo em três partes iguais: seta verde para cima no terço superior, seta amarela para a direita no do meio e seta vermelha para baixo no inferior. Clique no ícone de uma regra para escolher outro ícone ou outra cor. **Inverter ordem dos ícones** troca a ordem deles.

## Desempenho

**Valor mais baixo**, **Valor mais alto**, um ponto médio e qualquer limite em **Porcentagem** dependem do mínimo e do máximo gerais; por isso, a tabela faz duas consultas a mais. Com pontas de **Número** fixo, elas não são necessárias. Mudar só as cores ou a direção das barras redesenha a tabela sem consultar de novo.

## Nas exportações

**Exportar como Excel** grava as cores de fonte e de fundo como cores fixas das células, e as barras de dados como barras de dados do Excel, quando **Baseado em** é a própria medida. Os ícones não são exportados. Veja [Exportação](/documentation/Visualization/Export/).

Veja também: [Tabela](/documentation/Visualization/Table/) · [Tabela dinâmica](/documentation/Visualization/Pivot-Table/) · [Estilos de tabela](/documentation/Visualization/Table-Styles/)
