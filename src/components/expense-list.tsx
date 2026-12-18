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
        Aún no hay gastos en este grupo.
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
              Pagado por {expense.paidBy.name} ·{" "}
              {expense.createdAt.toLocaleDateString("es")}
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
