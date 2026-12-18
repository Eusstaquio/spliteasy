import { describe, expect, it } from "vitest";
import { calculateBalances, splitEqually } from "./balances";

describe("splitEqually", () => {
  it("reparte un importe divisible a partes iguales", () => {
    expect(splitEqually(900, 3)).toEqual([300, 300, 300]);
  });

  it("reparte los centavos sobrantes sin perder ninguno", () => {
    const parts = splitEqually(1000, 3);
    expect(parts).toEqual([334, 333, 333]);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(1000);
  });

  it("devuelve una lista vacía si no hay participantes", () => {
    expect(splitEqually(1000, 0)).toEqual([]);
  });
});

describe("calculateBalances", () => {
  const ana = { id: "ana", name: "Ana" };
  const luis = { id: "luis", name: "Luis" };
  const marta = { id: "marta", name: "Marta" };

  it("Ana paga una cena de 30 y Luis y Marta le deben 10 cada uno", () => {
    const result = calculateBalances([ana, luis, marta], [
      { amount: 3000, paidById: "ana" },
    ]);

    expect(result).toEqual([
      { participantId: "ana", name: "Ana", paid: 3000, share: 1000, balance: 2000 },
      { participantId: "luis", name: "Luis", paid: 0, share: 1000, balance: -1000 },
      { participantId: "marta", name: "Marta", paid: 0, share: 1000, balance: -1000 },
    ]);
  });

  it("los balances de un grupo siempre suman cero", () => {
    const result = calculateBalances([ana, luis, marta], [
      { amount: 1000, paidById: "ana" },
      { amount: 2599, paidById: "luis" },
      { amount: 1, paidById: "marta" },
    ]);

    const total = result.reduce((sum, b) => sum + b.balance, 0);
    expect(total).toBe(0);
  });

  it("sin gastos, todos tienen balance cero", () => {
    const result = calculateBalances([ana, luis], []);
    expect(result.every((b) => b.balance === 0)).toBe(true);
  });
});
