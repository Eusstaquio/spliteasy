import { describe, expect, it } from "vitest";
import { calculateBalances, splitEqually } from "./balances";

describe("splitEqually", () => {
  it("splits a divisible amount equally", () => {
    expect(splitEqually(900, 3)).toEqual([300, 300, 300]);
  });

  it("distributes the leftover cents without losing any", () => {
    const parts = splitEqually(1000, 3);
    expect(parts).toEqual([334, 333, 333]);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(1000);
  });

  it("returns an empty list when there are no participants", () => {
    expect(splitEqually(1000, 0)).toEqual([]);
  });
});

describe("calculateBalances", () => {
  const alice = { id: "alice", name: "Alice" };
  const bob = { id: "bob", name: "Bob" };
  const carol = { id: "carol", name: "Carol" };

  it("Alice pays for a dinner of 30 and Bob and Carol owe 10 each", () => {
    const result = calculateBalances([alice, bob, carol], [
      { amount: 3000, paidById: "alice" },
    ]);

    expect(result).toEqual([
      { participantId: "alice", name: "Alice", paid: 3000, share: 1000, balance: 2000 },
      { participantId: "bob", name: "Bob", paid: 0, share: 1000, balance: -1000 },
      { participantId: "carol", name: "Carol", paid: 0, share: 1000, balance: -1000 },
    ]);
  });

  it("group balances always add up to zero", () => {
    const result = calculateBalances([alice, bob, carol], [
      { amount: 1000, paidById: "alice" },
      { amount: 2599, paidById: "bob" },
      { amount: 1, paidById: "carol" },
    ]);

    const total = result.reduce((sum, b) => sum + b.balance, 0);
    expect(total).toBe(0);
  });

  it("with no expenses, everyone has a zero balance", () => {
    const result = calculateBalances([alice, bob], []);
    expect(result.every((b) => b.balance === 0)).toBe(true);
  });
});
