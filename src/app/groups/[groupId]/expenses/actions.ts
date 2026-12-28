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
    return { error: "Enter a description for the expense." };
  }
  if (amount === null) {
    return { error: "The amount must be a positive number with at most 2 decimal places." };
  }

  // The payer must belong to this group: a tampered form could send the id
  // of a participant from another one.
  const payer = await prisma.participant.findFirst({
    where: { id: paidById, groupId },
  });
  if (!payer) {
    return { error: "Choose who paid for the expense." };
  }

  await prisma.expense.create({
    data: { description, amount, groupId, paidById },
  });

  redirect(`/groups/${groupId}`);
}
