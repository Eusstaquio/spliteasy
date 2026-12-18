import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ExpenseList } from "@/components/expense-list";
import { BalanceList } from "@/components/balance-list";

export default async function GroupPage({ params }: PageProps<"/groups/[groupId]">) {
  // En Next.js 15+ `params` es una Promise, por eso hay que hacer await.
  const { groupId } = await params;

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    include: {
      // Ordenamos por id para que el reparto de centavos sea siempre el mismo.
      participants: { orderBy: { id: "asc" } },
      expenses: {
        orderBy: { createdAt: "desc" },
        include: { paidBy: true },
      },
    },
  });

  if (!group) notFound();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">{group.name}</h1>
        <p className="text-sm text-slate-500">
          {group.participants.map((p) => p.name).join(", ")}
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Balances</h2>
        <BalanceList
          participants={group.participants}
          expenses={group.expenses}
          currency={group.currency}
        />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Gastos</h2>
          <Link
            href={`/groups/${group.id}/expenses/new`}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            + Añadir gasto
          </Link>
        </div>
        <ExpenseList expenses={group.expenses} currency={group.currency} />
      </section>
    </div>
  );
}
