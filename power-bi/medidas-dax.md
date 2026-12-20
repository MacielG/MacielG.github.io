# Medidas DAX — Dashboard de vendas/funil SaaS (demo)

Modelo: tabela **`Eventos`** (uma linha por evento de assinatura ou cancelamento)
+ tabela **`Calendario`** relacionada por `Eventos[data]` → `Calendario[Data]`.

Colunas de `Eventos`: `data`, `cliente`, `plano`, `tipo_evento`
(`Nova assinatura` | `Cancelamento`), `valor_mensal`, `canal`.
Dataset fictício de exemplo: `dataset-vendas.csv` (543 eventos, 2026; abre no Excel).

> A base inicial de assinantes que já existiam antes do período entra como
> constante documentada (`BaseInicial`) — num projeto real, ela vem de uma
> linha de "saldo de abertura" na própria tabela de eventos.

> **O que este documento público traz:** 3 medidas completas de exemplo
> (as medidas-base do modelo, seções 1–3) e a **descrição** das demais —
> o que cada uma calcula, de quais medidas depende e onde é usada.
> O conjunto completo de medidas, já ajustado à base real do cliente,
> faz parte da entrega.

---

## 1. Novas Assinaturas *(exemplo completo)*
```dax
Novas Assinaturas =
CALCULATE (
    COUNTROWS ( Eventos ),
    Eventos[tipo_evento] = "Nova assinatura"
)
```

## 2. Cancelamentos *(exemplo completo)*
```dax
Cancelamentos =
CALCULATE (
    COUNTROWS ( Eventos ),
    Eventos[tipo_evento] = "Cancelamento"
)
```

## 3. Assinantes Ativos (foto no fim do período selecionado) *(exemplo completo)*
```dax
Assinantes Ativos =
VAR BaseInicial = 118  -- assinantes preexistentes ao período do dataset
VAR FimPeriodo = MAX ( Calendario[Data] )
RETURN
    BaseInicial
    + CALCULATE (
        [Novas Assinaturas],
        FILTER ( ALL ( Calendario ), Calendario[Data] <= FimPeriodo )
    )
    - CALCULATE (
        [Cancelamentos],
        FILTER ( ALL ( Calendario ), Calendario[Data] <= FimPeriodo )
    )
```

## 4. Ticket Médio (das novas assinaturas do período) *(descrita)*
Média do `valor_mensal` das novas assinaturas do período selecionado:
soma dos valores das linhas de "Nova assinatura" dividida pela medida
**Novas Assinaturas**. Alimenta o cartão de ticket do painel e entra no
cálculo do MRR.

## 5. MRR (receita recorrente mensal estimada, fim do período) *(descrita)*
**Assinantes Ativos** no fim do período × ticket geral das novas
assinaturas (média de `valor_mensal` sobre todas as assinaturas do
histórico, sem o filtro do período). É a medida central do painel:
alimenta o gráfico "MRR por mês", o cartão de MRR e a Receita Acumulada.

> Nota de modelagem: como a tabela é de **eventos** (não de mensalidades),
> o MRR é estimado como ativos × ticket geral das assinaturas. Num modelo com
> tabela de faturas/mensalidades, o MRR passa a ser a soma direta do mês —
> a troca é só nesta medida; o restante do painel não muda.

## 6. Receita Acumulada no Ano (soma do MRR de cada mês) *(descrita)*
Soma do **MRR** avaliado mês a mês dentro do ano selecionado (o MRR de
cada mês é o do fim daquele mês). Alimenta o cartão "Receita acumulada".

## 7. Churn % (cancelamentos sobre a base do início do período) *(descrita)*
**Cancelamentos** do período divididos pela base de ativos no início do
período — base que se obtém de **Assinantes Ativos** (fim do período)
desfazendo o movimento do período: − novas assinaturas + cancelamentos.
Alimenta o cartão de churn do painel.

## 8. Crescimento do MRR % (vs. mês anterior) *(descrita)*
Compara o **MRR** do mês selecionado com o MRR do mês anterior
(mesma medida deslocada um mês para trás no calendário) e devolve a
variação percentual. Alimenta o delta do cartão de MRR ("+13,0% vs.
novembro", no render da demo).

## 9. Conversão Trial → Assinatura (funil, quando há tabela de funil) *(descrita)*
**Novas Assinaturas** divididas pelo total de trials do período, lido
de uma tabela de funil (`Funil[trials]`) quando o cliente acompanha
trials. Alimenta a taxa de conversão exibida entre as etapas do funil.

---

### Como montar o .pbix a partir deste pacote
1. Power BI Desktop → **Obter dados** → importar `dataset-vendas.csv`.
2. Criar a tabela `Calendario` (01/01/2026–31/12/2026) e relacionar `Data` → `Eventos[data]`.
3. Criar as medidas-base pelos exemplos das seções 1–3; as demais medidas
   do painel são entregues prontas no projeto, ajustadas à base do cliente.
4. Montar os visuais conforme a página-render desta demo (KPIs, MRR por mês,
   funil e mix por plano) e salvar como `.pbix`.
