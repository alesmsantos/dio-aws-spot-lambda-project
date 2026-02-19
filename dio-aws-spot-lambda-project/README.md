# RELATÓRIO DE IMPLEMENTAÇÃO DE SERVIÇOS AWS

**Data:** 19/02/2026  
**Empresa:** MediaStream  
**Responsável:** Alessandra Santos

## Introdução
Este relatório apresenta o processo de implementação de ferramentas na empresa **MediaStream**, realizado por **Alessandra Santos**. O objetivo do projeto foi elencar 3 serviços AWS com a finalidade de realizar diminuição de custos imediatos no processamento de vídeos para preview.

## Descrição do Projeto
O projeto de implementação de ferramentas foi dividido em 3 etapas, cada uma com seus objetivos específicos. A seguir, serão descritas as etapas do projeto:

### Etapa 1: AWS Lambda para Processamento Leve
- **Nome da ferramenta:** AWS Lambda com FFmpeg estático
- **Foco da ferramenta:** Processamento serverless de vídeos pequenos (<300MB)
- **Descrição de caso de uso:** Quando um usuário faz upload de um vídeo para o bucket S3, uma função Lambda é automaticamente acionada. A função contém uma versão compilada do FFmpeg que gera uma versão em baixa resolução do vídeo (480p) e armazena em uma pasta separada. Esta abordagem elimina a necessidade de servidores sempre ativos, reduzindo custos em arquivos menores [citation:6].

### Etapa 2: EC2 Spot Instances para Processamento Pesado
- **Nome da ferramenta:** Amazon EC2 Spot Fleet
- **Foco da ferramenta:** Processamento de vídeos grandes com custo reduzido
- **Descrição de caso de uso:** Para vídeos >300MB, a Lambda aciona a criação de uma frota de instâncias Spot EC2. As instâncias são configuradas com um grande disco RAM para processamento rápido. Após concluir o trabalho, a instância se auto-destrói, garantindo cobrança apenas pelo tempo efetivamente utilizado. A estratégia de "diversified allocation" distribui as instâncias entre diferentes pools de capacidade para minimizar interrupções [citation:2][citation:7].

### Etapa 3: Amazon S3 com Event-Driven Architecture
- **Nome da ferramenta:** Amazon S3 Event Notifications
- **Foco da ferramenta:** Orquestração automatizada do pipeline
- **Descrição de caso de uso:** O bucket S3 é configurado para disparar eventos quando novos objetos são criados. Dependendo do tamanho do arquivo, o evento roteia para a função Lambda apropriada (processamento direto ou acionamento de Spot). Esta arquitetura baseada em eventos elimina a necessidade de polling constante, reduzindo ainda mais o consumo de recursos [citation:6][citation:8].

## Conclusão
A implementação de ferramentas na empresa **MediaStream** tem como esperado **redução de aproximadamente 80% nos custos mensais de processamento de vídeos**, além de automatizar completamente o fluxo de geração de previews. A combinação de Lambda para cargas leves e Spot para cargas pesadas provou ser altamente eficiente, balanceando performance e economia. Recomenda-se a continuidade da utilização das ferramentas implementadas e a busca por novas tecnologias que possam melhorar ainda mais os processos da empresa.

## Anexos
- [Diagrama da Arquitetura](./anexos/arquitetura-diagram.png)
- [Planilha de Comparação de Custos](./anexos/custos-comparativo.xlsx)
- [Prints das Configurações](./anexos/prints-configuracao/)
  - Configuração do bucket S3
  - Funções Lambda implementadas
  - Configuração do Spot Fleet
  - CloudWatch Metrics mostrando economia

---

Assinatura do Responsável pelo Projeto:

**Alessandra Santos**