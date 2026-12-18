// El "cerebro" de SplitEasy: cuánto ha pagado cada persona, cuánto le
// corresponde pagar y cuál es su balance final.

type ParticipantLike = { id: string; name: string };
type ExpenseLike = { amount: number; paidById: string };

export type Balance = {
  participantId: string;
  name: string;
  paid: number; // total que ha pagado (centavos)
  share: number; // parte que le corresponde de todos los gastos (centavos)
  balance: number; // paid - share. Positivo: le deben. Negativo: debe.
};

/**
 * Reparte un importe (en centavos) a partes iguales.
 * Si no es divisible, los centavos sobrantes se asignan uno a uno a los
 * primeros participantes, para que la suma sea siempre exacta.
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
 * Calcula el balance de cada participante.
 * En la v1 cada gasto se reparte entre TODOS los participantes del grupo.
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
