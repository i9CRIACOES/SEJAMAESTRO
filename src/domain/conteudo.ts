import type { StepId } from "./steps";

export interface CardVoceSabia { numero: string; texto: string; fonte: string }

export const VOCE_SABIA: CardVoceSabia[] = [
  { numero: "3,6%", texto: "89% dizem que o criativo decide a performance. Só 3,6% otimizam o criativo de fato. A distância entre os dois números é a fila.", fonte: "EMARKETER com Perion · abril de 2026" },
  { numero: "78%", texto: "dos profissionais de marketing precisam de mais conteúdo personalizado do que conseguem produzir. Capacidade de produção é hoje o primeiro obstáculo da personalização.", fonte: "Salesforce, State of Marketing 2026 · 4.450 respondentes" },
  { numero: "72,1%", texto: "esperam a performance cair para mexer no criativo. Não por escolha: trocar o criativo custa uma nova passagem pela fila.", fonte: "EMARKETER com Perion · abril de 2026" },
  { numero: "<10%", texto: "dos ativos criativos são testados antes de ir ao ar. Criativo validado antes do lançamento está associado a +46% de receita.", fonte: "EMARKETER com Toluna · maio de 2026" },
];

export const REACAO_PERFIL = "Perfil montado. Agora vamos à operação.";

export const REACOES: Record<StepId, string[]> = {
  pecas: ["Operação enxuta. Vamos ver o custo.", "Volume em ritmo de cruzeiro.", "Volume de gente grande.", "Isso já é uma fábrica de peças.", "Mais de 400. A fila vira assunto sério."],
  custo: ["Estrutura leve. Anotado.", "Estrutura média. Anotado.", "Investimento considerável.", "Estrutura robusta.", "Estrutura de alto calibre.", "Operação de peso. Vamos à conta."],
  horas: ["Rápido. A peça sai em poucas horas.", "Ritmo comum de mercado.", "Quase um dia útil por peça.", "Mais de um dia de gente por peça.", "Cada peça vira um pequeno projeto."],
  mont: ["Time focado em criar. Bom sinal.", "Equilíbrio entre criar e montar.", "A montagem já come a maior parte.", "Quase tudo é montagem. Anotei."],
  mult: ["O volume de hoje dá conta. Anotado.", "O dobro. A ambição entrou na conta.", "Três vezes mais. Bastante peça parada.", "Cinco vezes ou mais. Muita peça na fila."],
};

/** Cases do Maestro Composer (texto do artefato aprovado do Seja Maestro). */
export interface Case { marca: string; numeros: { valor: string; rotulo: string }[] }
export const CASES: Case[] = [
  { marca: "Youcom", numeros: [{ valor: "+35%", rotulo: "volume de envios" }, { valor: "+22,2%", rotulo: "CTR" }, { valor: "+22,6%", rotulo: "CTOR" }] },
  { marca: "e)lens", numeros: [{ valor: "+92%", rotulo: "abertura" }, { valor: "2,7×", rotulo: "receita do e-mail" }] },
];
export const CASES_NOTA = "Cases entregues pela Always On com método. O Maestro é esse método virado plataforma; resultados anteriores ao produto não são atribuídos a ele.";
