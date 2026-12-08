export type StepId = "pecas" | "custo" | "horas" | "mont" | "mult";
export type Fase = "operacao";
export interface Opcao {
  valor: number;
  rotulo: string;
}
export interface Pergunta {
  id: StepId;
  fase: Fase;
  eyebrow: string;
  pergunta: string;
  ajuda: string;
  opcoes: Opcao[];
}

export const FASE_NOME: Record<Fase, string> = { operacao: "A operação criativa" };

export const SETORES = [
  "Varejo",
  "E-commerce / marketplace",
  "Moda e vestuário",
  "Serviços financeiros e seguros",
  "Saúde e bem-estar",
  "Educação",
  "Telecom",
  "Indústria e bens de consumo",
  "Energia e utilities",
  "Turismo e hospedagem",
  "Companhias aéreas",
  "Mobilidade e locação (carros, bikes, patinetes)",
  "Alimentos e bebidas",
  "Tecnologia e SaaS",
  "Agência de publicidade, marketing ou CRM",
  "Outro",
];

export const FATURAMENTOS = [
  "Até R$ 100 milhões",
  "De R$ 100 a 500 milhões",
  "De R$ 500 milhões a R$ 1 bilhão",
  "De R$ 1 a 5 bilhões",
  "Mais de R$ 5 bilhões",
];

const o = (valor: number, rotulo: string): Opcao => ({ valor, rotulo });

export const PERGUNTAS: Pergunta[] = [
  {
    id: "pecas", fase: "operacao", eyebrow: "01 · Volume",
    pergunta: "Quantas peças saem por mês?",
    ajuda: "Conte cada variação separada. Quase sempre o número é maior do que o time imagina.",
    opcoes: [o(12, "Até 20 peças"), o(35, "De 21 a 50"), o(95, "De 51 a 150"), o(260, "De 151 a 400"), o(600, "Mais de 400")],
  },
  {
    id: "custo", fase: "operacao", eyebrow: "02 · Custo",
    pergunta: "Quanto custa por mês a turma que produz essas peças?",
    ajuda: "Salários e encargos de quem põe a mão, mais o fee da agência. Só produção: sem mídia, sem time de dados, sem liderança.",
    opcoes: [
      o(10000, "Até R$ 15 mil"), o(26000, "De R$ 15 a 40 mil"), o(62000, "De R$ 40 a 90 mil"),
      o(130000, "De R$ 90 a 180 mil"), o(250000, "De R$ 180 a 350 mil"), o(450000, "Mais de R$ 350 mil"),
    ],
  },
  {
    id: "horas", fase: "operacao", eyebrow: "03 · Esforço",
    pergunta: "Uma única peça: quantas horas de gente ela consome, da ideia aprovada até o envio?",
    ajuda: "Some todo mundo que encosta nela: briefing, texto, arte, montagem, revisão, aprovação e configuração.",
    opcoes: [o(1.5, "1 a 2 horas"), o(4, "De 3 a 5 horas"), o(8, "De 6 a 10 horas"), o(15, "De 11 a 20 horas"), o(25, "Mais de 20 horas")],
  },
  {
    id: "mont", fase: "operacao", eyebrow: "04 · Natureza do trabalho",
    pergunta: "Desse tempo, quanto é montagem e quanto é criação de verdade?",
    ajuda: "Montar o HTML, trocar a imagem por segmento, adaptar o texto para a quinta variação, configurar o disparo. A parte que ninguém coloca no portfólio.",
    opcoes: [
      o(0.2, "Quase tudo é criação, montagem fica em uns 20%"),
      o(0.4, "Mais criação que montagem, uns 40% de montagem"),
      o(0.6, "Mais montagem que criação, uns 60%"),
      o(0.8, "Quase tudo é montagem, uns 80%"),
    ],
  },
  {
    id: "mult", fase: "operacao", eyebrow: "05 · Teto",
    pergunta: "Se não existisse fila nem custo extra, quantas peças você soltaria por mês?",
    ajuda: "Pense no que o calendário comercial pediria, não no que a estrutura de hoje aguenta.",
    opcoes: [o(1, "O mesmo que hoje"), o(2, "Mais ou menos o dobro"), o(3, "Umas três vezes mais"), o(5, "Cinco vezes ou mais")],
  },
];

export const PERGUNTA_POR_ID = Object.fromEntries(PERGUNTAS.map((p) => [p.id, p])) as Record<StepId, Pergunta>;
