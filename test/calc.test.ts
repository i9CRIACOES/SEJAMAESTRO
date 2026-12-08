import { describe, expect, it } from "vitest";
import { calcular } from "@/domain/calc";
import { ajustesDeCampos, entradasDe, type Respostas } from "@/domain/entradas";
import { contas, verdict } from "@/domain/readings";
import { combinacoes, estadoOriginal } from "./combinacoes";
import { ref } from "./referencia";

const deLa = <T,>(x: T): T => structuredClone(x);
/** As 5 perguntas da versão Composer, com os mesmos valores e a mesma ordem de opções do original. */
const IDS = ["pecas", "custo", "horas", "mont", "mult"] as const;
/** Tudo o que a conta em dinheiro devolve. Fila e marca não são perguntadas nesta versão. */
const DINHEIRO = ["preco", "rec", "pecas", "custo", "horas", "mont", "mult", "custoPeca", "horasMes", "custoHora", "horasMont", "pessoas",
  "piso", "gap", "custoGap", "teto", "recursos", "frac", "pecasEq", "horasEq", "f"] as const;
const so = (r: Record<string, unknown>) => Object.fromEntries(DINHEIRO.map((k) => [k, r[k]]));
const nossas = (c: Record<string, number>) => Object.fromEntries(IDS.map((id) => [id, c[id]])) as Respostas;

describe("calcular() == calc() original do custo da fila (maestro.com.ai)", () => {
  it.each(combinacoes().map((c, i) => [i, c] as const))("combinação %i", (_i, c) => {
    expect(so(calcular(entradasDe(nossas(c))) as never)).toEqual(so(deLa(ref.calc(estadoOriginal(c)))));
  });

  it("com números ajustados na calculadora", () => {
    const casos = [
      { pecas: "1", custo: "1000", horas: "0.25", mont: "0", dias: "0.5", mult: "1", rec: "1000", preco: "0" },
      { pecas: "40", custo: "85000", horas: "6.5", mont: "55", dias: "12", mult: "4.5", rec: "18000", preco: "6000" },
      { pecas: "", custo: "", horas: "", mont: "", dias: "", mult: "", rec: "", preco: "" },
    ];
    const base = combinacoes()[0];
    for (const campos of casos) {
      const aj = ajustesDeCampos(campos);
      expect(so(calcular(entradasDe(nossas(base), aj)) as never)).toEqual(so(deLa(ref.calc({ ...estadoOriginal(base), ...aj }))));
    }
  });

  it("caso de conferência: 95 peças, R$ 62 mil, 8 h, 60% de montagem, 3× mais", () => {
    const r = calcular(entradasDe({ pecas: 2, custo: 2, horas: 2, mont: 2, mult: 2 }));
    expect(r.piso).toBe(37200);
    expect(r.custoGap).toBe(124000);
    expect(r.teto).toBe(161200);
    const c = contas(r);
    expect(c.piso).toBe("R$ 62.000 × 60% de montagem = R$ 37.200 por mês");
    expect(c.gap).toBe("95 peças × (3 − 1) = 190 peças que faltam");
    expect(c.custoGap).toBe("190 peças × R$ 653 = R$ 124.000 por mês");
    expect(c.teto).toBe("R$ 37.200 + R$ 124.000 = R$ 161.200 por mês");
    expect(verdict(r).lamp).toBe("Caso fechado");
  });

  it("veredicto não menciona marca (não perguntada)", () => {
    for (const c of combinacoes()) {
      const v = verdict(calcular(entradasDe(nossas(c))));
      expect(v.b + v.t).not.toMatch(/exposição de marca|governança da sua marca/);
    }
  });

  it("entradasDe recusa resposta faltando e opção fora do intervalo", () => {
    expect(() => entradasDe({})).toThrow(/sem resposta/);
    expect(() => entradasDe({ pecas: 99, custo: 0, horas: 0, mont: 0, mult: 0 })).toThrow(/opção inválida: 99/);
  });
});
