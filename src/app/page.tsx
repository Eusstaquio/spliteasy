import Link from "next/link";
import { prisma } from "@/lib/prisma";

// Esta página lee de la base de datos en cada visita, así que le decimos a
// Next.js que NO la genere como HTML estático al hacer el build.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const groups = await prisma.group.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { participants: true, expenses: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Mis grupos</h1>
        <Link
          href="/groups/new"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          + Nuevo grupo
        </Link>
      </div>

      {groups.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Todavía no hay grupos. ¡Crea el primero para empezar a dividir gastos!
        </p>
      ) : (
        <ul className="space-y-3">
          {groups.map((group) => (
            <li key={group.id}>
              <Link
                href={`/groups/${group.id}`}
                className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-emerald-400"
              >
                <p className="font-semibold">{group.name}</p>
                <p className="text-sm text-slate-500">
                  {group._count.participants} participantes ·{" "}
                  {group._count.expenses} gastos
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
