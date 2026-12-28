type ParticipantLike = { id: string; name: string };
type ExpenseLike = { amount: number; paidById: string };

export type Balance = {
  participantId: string;
  name: string;
  paid: number; // total they have paid (cents)
  share: number; // their share of all expenses (cents)
  balance: number; // paid - share. Positive: they are owed. Negative: they owe.
};

/**
 * Splits an amount (in cents) equally.
 * If it is not divisible, the leftover cents are assigned one by one to the
 * first participants, so the sum is always exact.
 *
 * splitEqually(1000, 3) -> [334, 333, 333]
 */
export function splitEqually(amount: number, count: number): number[] {
  if (count <= 0) return [];
  const base = Math.floor(amount / count);
  const remainder = amount % count;
  return Array.from({ length: count }, (_, i) => base + (i < remainder ? 1 : 0));
}

/**
 * Calculates each participant's balance.
 * In v1 every expense is split among ALL the participants in the group.
 */
export function calculateBalances(
  participants: ParticipantLike[],
  expenses: ExpenseLike[],
): Balance[] {
  const balances = new Map<string, Balance>(
    participants.map((p) => [
      p.id,
      { participantId: p.id, name: p.name, paid: 0, share: 0, balance: 0 },
    ]),
  );

  for (const expense of expenses) {
    const payer = balances.get(expense.paidById);
    if (payer) payer.paid += expense.amount;

    const shares = splitEqually(expense.amount, participants.length);
    participants.forEach((p, i) => {
      balances.get(p.id)!.share += shares[i];
    });
  }

  for (const b of balances.values()) {
    b.balance = b.paid - b.share;
  }

  return [...balances.values()];
}
