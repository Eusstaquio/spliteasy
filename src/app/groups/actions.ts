"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export type FormState = { error: string | null };

export async function createGroup(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const currency = String(formData.get("currency") ?? "").trim() || "$";
  const participantNames = formData
    .getAll("participants")
    .map((value) => String(value).trim())
    .filter((value) => value.length > 0);

  if (name.length === 0) {
    return { error: "The group needs a name." };
  }
  if (participantNames.length < 2) {
    return { error: "Add at least two participants." };
  }
  const uniqueNames = new Set(participantNames.map((n) => n.toLowerCase()));
  if (uniqueNames.size !== participantNames.length) {
    return { error: "Some participants have the same name." };
  }

  const group = await prisma.group.create({
    data: {
      name,
      currency,
      participants: {
        create: participantNames.map((participantName) => ({ name: participantName })),
      },
    },
  });

  // redirect() works by throwing, so keep it outside any try/catch.
  redirect(`/groups/${group.id}`);
}
