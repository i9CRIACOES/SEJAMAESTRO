# Seja Maestro · Composer

LP do Maestro Composer: 5 perguntas sobre a operação criativa e um painel com a conta à vista. Visual e funcionalidades da Fábrica de soluções (questionario.aodigital.net.br); conteúdo só do Composer.

## Fluxo

Portão → Recepção (setor e faturamento) → 5 estações (peças por mês, custo da estrutura, horas por peça, % de montagem, quantas vezes mais faria) → 4 letreiros de mercado em tela cheia entre as estações → cofre (contato) → painel → expedição (vídeo e pedido de sessão).

## O motor da conta

É o `calc()` do custo da fila do maestro.com.ai, sem alteração. `test/calc.test.ts` compara o resultado com o código original (`docs/referencia/custo-da-fila/calc.js`) em mais de 400 combinações de respostas.

| Número | Fórmula |
|---|---|
| Custo por peça | custo ÷ peças |
| Custo por hora | custo ÷ (peças × horas) |
| **Desperdício hoje** | custo × % montagem |
| Peças que faltam | peças × (multiplicador − 1) |
| **Custo para crescer** | peças que faltam × custo por peça |
| **Valor em jogo** | desperdício hoje + custo para crescer |
| Recursos equivalentes | valor em jogo ÷ R$ 25.000 |
| Relação com o Composer | valor em jogo ÷ R$ 6.000 |

Caso de conferência (95 peças, R$ 62 mil/mês, 8 h, 60%, 3×): desperdício R$ 37.200, custo para crescer R$ 124.000, valor em jogo R$ 161.200, 26,9× a mensalidade.

Referências fixas (editáveis na calculadora do painel): mensalidade do Composer R$ 6.000 e custo de um recurso alocado R$ 25.000 (`src/domain/constants.ts`). Farol: verde a partir de R$ 25.000 em jogo, amarelo a partir de R$ 12.000.

O que ficou de fora de propósito: fila (dias), bloco de marca e o "valor em risco" sobre a receita anual do assessment de 5 módulos.

## Verificar

Node 22: `npm ci`, `npm test`, `npm run build`. Ponta a ponta: `npx vite preview --host 127.0.0.1` e `E2E_BLOQUEAR=1 python e2e/fluxo_e2e.py http://127.0.0.1:4173`.

## Envio dos leads

`src/data/lead.ts` envia ao webhook n8n da Base (`VITE_WEBHOOK_URL` sobrescreve). As colunas de fila e marca vão vazias. Antes de publicar, confirme com quem mantém a planilha se esta LP deve gravar na mesma planilha e com qual marcação de origem.

## Publicar

Esta branch (`composer-lp`) não publica nada. O deploy roda só em push na `main` (Actions → branch `deploy` → Plesk em sejamaestro.aodigital.net.br). Para substituir a LP atual, faça o merge da `composer-lp` na `main`.
