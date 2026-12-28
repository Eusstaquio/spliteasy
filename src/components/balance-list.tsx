import { calculateBalances } from "@/lib/balances";
import { formatMoney } from "@/lib/money";

type BalanceListProps = {
  currency: string;
  participants: { id: string; name: string }[];
  expenses: { amount: number; paidById: string }[];
};

export function BalanceList({ participants, expenses, currency }: BalanceListProps) {
  const balances = calculateBalances(participants, expenses);

  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {balances.map((b) => (
        <li key={b.participantId} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="font-medium">{b.name}</p>
            <p className="text-sm text-slate-500">
              Paid {formatMoney(b.paid, currency)} · Share{" "}
              {formatMoney(b.share, currency)}
            </p>
          </div>
          <BalanceAmount cents={b.balance} currency={currency} />
        </li>
      ))}
    </ul>
  );
}

function BalanceAmount({ cents, currency }: { cents: number; currency: string }) {
  if (cents > 0) {
    return (
      <p className="text-right font-semibold text-emerald-600 tabular-nums">
        +{formatMoney(cents, currency)}
        <span className="block text-xs font-normal">is owed</span>
      </p>
    );
  }
  if (cents < 0) {
    return (
      <p className="text-right font-semibold text-red-600 tabular-nums">
        {formatMoney(cents, currency)}
        <span className="block text-xs font-normal">owes</span>
      </p>
    );
  }
  return <p className="text-right text-slate-500">Settled up</p>;
}
