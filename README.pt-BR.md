# Orça — Gestão de orçamentos

[English](README.md) · Estudo de produto independente de Luiz Edwart. A interface usa português de Portugal e valores em euros. Todos os exemplos são fictícios.

## Pergunta de produto

Se a empresa tem vários orçamentos em aberto, como saber qual precisa de atenção hoje? Uma proposta pode estar parada porque falta uma medição interna ou porque o cliente ainda está decidindo. Por isso, o painel separa estado, pessoa responsável e prazo da próxima ação.

## Abrir e demonstrar

Abra index.html em um navegador moderno. Clique em **Ações em atraso** e selecione **Casa da Foz**. Marque como aprovado e salve. As ações em atraso passam de duas para uma, o valor aprovado de 12.880 € para 14.680 € e a aprovação de 67% para 75%. Esses valores demonstram a lógica do sistema.

Em **Novo orçamento**, informe cliente, obra, responsável, itens e condições. Use **Imprimir / PDF** para abrir a impressão do navegador. A impressão não grava o orçamento. Use **Guardar orçamento** para salvar. **Repor dados** substitui os registros locais após confirmação.

## Regras e limites

- Os cartões superiores usam a base inteira. Os filtros afetam a lista e a soma da seleção.
- A taxa divide aprovações pelas decisões concluídas. Aprovação não confirma pagamento.
- Quantidades inteiras e preços finais em centavos. Não há cálculo fiscal. Os prazos seguem Lisboa.
- HTML, CSS e JavaScript sem dependências. Os dados ficam no navegador, se o armazenamento local estiver disponível. Não há login, sincronização, histórico de alterações ou envio de mensagens. Não use dados reais.
- Execute node test.cjs para verificar a lógica com armazenamento e interface simulados. Valide impressão e visual em navegador real antes de publicar.

## Validação proposta

Observar três gestores escolhendo qual proposta rever primeiro. Registrar tempo até a decisão, escolhas equivocadas e informações ausentes. Ainda não há resultados de testes com clientes.

## Painel v2

![Orça](preview.png)

Clique num indicador ou numa barra para abrir as propostas correspondentes. Consulte a agenda ou selecione um cliente ou responsável. Ctrl+K ativa a busca. O CSV inclui a seleção atual ou todos os registros da visão geral. O gráfico usa valores atuais agrupados por data de criação e exclui registros antigos sem essa data. Créditos de Manrope e Lucide em THIRD-PARTY.txt.
