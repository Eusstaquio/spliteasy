import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ExpenseForm } from "@/components/expense-form";

export default async function NewExpensePage({
  params,
}: PageProps<"/groups/[groupId]/expenses/new">) {
  const { groupId } = await params;

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    include: { participants: { orderBy: { name: "asc" } } },
  });

  if (!group) notFound();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link href={`/groups/${group.id}`} className="text-sm text-emerald-600 hover:underline">
          ← {group.name}
        </Link>
        <h1 className="text-2xl font-bold">Nuevo gasto</h1>
      </div>
      <ExpenseForm
        groupId={group.id}
        currency={group.currency}
        participants={group.participants}
      />
    </div>
  );
}
