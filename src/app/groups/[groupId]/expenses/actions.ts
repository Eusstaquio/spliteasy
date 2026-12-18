"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseAmountToCents } from "@/lib/money";

export type ExpenseFormState = { error: string | null };

export async function createExpense(
  groupId: string,
  _prevState: ExpenseFormState,
  formData: FormData,
): Promise<ExpenseFormState> {
  const description = String(formData.get("description") ?? "").trim();
  const amount = parseAmountToCents(String(formData.get("amount") ?? ""));
  const paidById = String(formData.get("paidById") ?? "");

  if (description.length === 0) {
    return { error: "Escribe una descripción para el gasto." };
  }
  if (amount === null) {
    return { error: "El importe debe ser un número positivo, con 2 decimales como máximo." };
  }

  // Comprobamos que quien pagó pertenece a ESTE grupo. Si no, alguien podría
  // manipular el formulario y enviar el id de un participante de otro grupo.
  const payer = await prisma.participant.findFirst({
    where: { id: paidById, groupId },
  });
  if (!payer) {
    return { error: "Elige quién pagó el gasto." };
  }

  await prisma.expense.create({
    data: { description, amount, groupId, paidById },
  });

  redirect(`/groups/${groupId}`);
}
