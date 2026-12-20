# Medidas DAX — Dashboard de vendas/funil SaaS (demo)

Modelo: tabela **`Eventos`** (uma linha por evento de assinatura ou cancelamento)
+ tabela **`Calendario`** relacionada por `Eventos[data]` → `Calendario[Data]`.

Colunas de `Eventos`: `data`, `cliente`, `plano`, `tipo_evento`
(`Nova assinatura` | `Cancelamento`), `valor_mensal`, `canal`.
Dataset fictício de exemplo: `dataset-vendas.csv` (543 eventos, 2026; abre no Excel).

> A base inicial de assinantes que já existiam antes do período entra como
> constante documentada (`BaseInicial`) — num projeto real, ela vem de uma
> linha de "saldo de abertura" na própria tabela de eventos.

---

## 1. Novas Assinaturas
```dax
Novas Assinaturas =
CALCULATE (
    COUNTROWS ( Eventos ),
    Eventos[tipo_evento] = "Nova assinatura"
)
```

## 2. Cancelamentos
```dax
Cancelamentos =
CALCULATE (
    COUNTROWS ( Eventos ),
    Eventos[tipo_evento] = "Cancelamento"
)
```

## 3. Assinantes Ativos (foto no fim do período selecionado)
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

## 4. Ticket Médio (das novas assinaturas do período)
```dax
Ticket Médio =
DIVIDE (
    CALCULATE ( SUM ( Eventos[valor_mensal] ), Eventos[tipo_evento] = "Nova assinatura" ),
    [Novas Assinaturas]
)
```

## 5. MRR (receita recorrente mensal estimada, fim do período)
```dax
MRR =
VAR TicketGeral =
    CALCULATE (
        DIVIDE ( SUM ( Eventos[valor_mensal] ), COUNTROWS ( Eventos ) ),
        Eventos[tipo_evento] = "Nova assinatura",
        ALL ( Calendario )
    )
RETURN
    [Assinantes Ativos] * TicketGeral
```
> Nota de modelagem: como a tabela é de **eventos** (não de mensalidades),
> o MRR é estimado como ativos × ticket geral das assinaturas. Num modelo com
> tabela de faturas/mensalidades, o MRR passa a ser a soma direta do mês —
> a troca é só nesta medida; o restante do painel não muda.

## 6. Receita Acumulada no Ano (soma do MRR de cada mês)
```dax
Receita Acumulada =
SUMX (
    VALUES ( Calendario[Mês] ),
    [MRR]
)
```

## 7. Churn % (cancelamentos sobre a base do início do período)
```dax
Churn % =
VAR AtivosInicio = [Assinantes Ativos] - [Novas Assinaturas] + [Cancelamentos]
RETURN
    DIVIDE ( [Cancelamentos], AtivosInicio )
```

## 8. Crescimento do MRR % (vs. mês anterior)
```dax
Crescimento MRR % =
VAR MRRAnterior =
    CALCULATE ( [MRR], DATEADD ( Calendario[Data], -1, MONTH ) )
RETURN
    DIVIDE ( [MRR] - MRRAnterior, MRRAnterior )
```

## 9. Conversão Trial → Assinatura (funil, quando há tabela de funil)
```dax
Conversão Trial % =
DIVIDE ( [Novas Assinaturas], SUM ( Funil[trials] ) )
```

---

### Como montar o .pbix a partir deste pacote
1. Power BI Desktop → **Obter dados** → importar `dataset-vendas.csv`.
2. Criar a tabela `Calendario` (01/01/2026–31/12/2026) e relacionar `Data` → `Eventos[data]`.
3. Criar as medidas acima, na ordem (umas dependem das outras).
4. Montar os visuais conforme a página-render desta demo (KPIs, MRR por mês,
   funil e mix por plano) e salvar como `.pbix`.
