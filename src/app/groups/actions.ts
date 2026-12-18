"use server";

// Server Actions: funciones que se ejecutan en el SERVIDOR pero que se pueden
// llamar directamente desde un formulario. Así no necesitamos crear una API.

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

  // Validaciones: nunca confíes solo en el navegador, valida también aquí.
  if (name.length === 0) {
    return { error: "El grupo necesita un nombre." };
  }
  if (participantNames.length < 2) {
    return { error: "Añade al menos dos participantes." };
  }
  const uniqueNames = new Set(participantNames.map((n) => n.toLowerCase()));
  if (uniqueNames.size !== participantNames.length) {
    return { error: "Hay participantes con el mismo nombre." };
  }

  // Creamos el grupo y sus participantes en una sola operación ("nested write").
  const group = await prisma.group.create({
    data: {
      name,
      currency,
      participants: {
        create: participantNames.map((participantName) => ({ name: participantName })),
      },
    },
  });

  // redirect() lanza una excepción especial que Next.js convierte en una
  // redirección. Por eso va fuera de cualquier try/catch.
  redirect(`/groups/${group.id}`);
}
