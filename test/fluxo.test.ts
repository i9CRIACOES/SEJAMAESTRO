import { describe, expect, it } from "vitest";
import { PERGUNTAS } from "@/domain/steps";
import { ESTACOES, ESTADO_INICIAL, SEQUENCIA, progresso, quizReducer, respostasCompletas, secaoDesbloqueada } from "@/flow/quiz";

describe("fluxo Composer", () => {
  it("5 perguntas, 6 estações e 4 letreiros de mercado", () => {
    expect(PERGUNTAS.map((p) => p.id)).toEqual(["pecas", "custo", "horas", "mont", "mult"]);
    expect(ESTACOES).toEqual(["perfil", "pecas", "custo", "horas", "mont", "mult"]);
    expect(SEQUENCIA.filter((t) => t.tipo === "vocesabia")).toHaveLength(4);
  });

  it("cada seção só abre com as anteriores feitas", () => {
    let e = quizReducer(quizReducer(ESTADO_INICIAL, { type: "perfil", campo: "setor", valor: "Varejo" }), { type: "perfil", campo: "fat", valor: "x" });
    const iCusto = SEQUENCIA.findIndex((t) => t.tipo === "pergunta" && t.id === "custo");
    expect(secaoDesbloqueada(e, iCusto)).toBe(false);
    e = quizReducer(e, { type: "responder", id: "pecas", opcao: 1 });
    expect(secaoDesbloqueada(e, iCusto)).toBe(true);
    for (const id of ["custo", "horas", "mont", "mult"] as const) e = quizReducer(e, { type: "responder", id, opcao: 0 });
    expect(respostasCompletas(e)).toBe(true);
    expect(progresso(e).feitos).toBe(6);
  });
});
