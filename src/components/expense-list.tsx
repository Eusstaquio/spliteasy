import { formatMoney } from "@/lib/money";

type ExpenseListProps = {
  currency: string;
  expenses: {
    id: string;
    description: string;
    amount: number;
    createdAt: Date;
    paidBy: { name: string };
  }[];
};

export function ExpenseList({ expenses, currency }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-slate-500">
        No expenses in this group yet.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="font-medium">{expense.description}</p>
            <p className="text-sm text-slate-500">
              Paid by {expense.paidBy.name} ·{" "}
              {expense.createdAt.toLocaleDateString("en-US")}
            </p>
          </div>
          <p className="font-semibold tabular-nums">
            {formatMoney(expense.amount, currency)}
          </p>
        </li>
      ))}
    </ul>
  );
}
