"use client";

// Componente de cliente: se ejecuta en el navegador porque necesita estado
// (la lista de participantes cambia al pulsar "Añadir participante").

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { createGroup, type FormState } from "@/app/groups/actions";

const initialState: FormState = { error: null };

export function CreateGroupForm() {
  // useActionState conecta el formulario con la Server Action y nos da
  // el último resultado (state) y si se está enviando (isPending).
  const [state, formAction, isPending] = useActionState(createGroup, initialState);

  // Cada participante necesita una "key" estable para React, por eso
  // guardamos un id además del índice.
  const [participants, setParticipants] = useState([
    { key: 1 },
    { key: 2 },
  ]);
  const [nextKey, setNextKey] = useState(3);

  function addParticipant() {
    setParticipants([...participants, { key: nextKey }]);
    setNextKey(nextKey + 1);
  }

  function removeParticipant(key: number) {
    setParticipants(participants.filter((p) => p.key !== key));
  }

  // Enviamos el formulario "a mano" en vez de usar <form action={...}>.
  // Motivo: con <form action> React vacía los campos al enviar, y si el
  // servidor devuelve un error el usuario tendría que escribirlo todo otra vez.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
        <label className="block space-y-1">
          <span className="text-sm font-medium">Nombre del grupo</span>
          <input
            name="name"
            required
            placeholder="Viaje a la playa"
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-sm font-medium">Moneda</span>
          <input
            name="currency"
            defaultValue="$"
            maxLength={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-medium">Participantes</legend>
        {participants.map((participant, index) => (
          <div key={participant.key} className="flex gap-2">
            <input
              name="participants"
              placeholder={`Participante ${index + 1}`}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
            {participants.length > 2 && (
              <button
                type="button"
                onClick={() => removeParticipant(participant.key)}
                className="rounded-lg px-3 text-slate-500 hover:bg-slate-100"
                aria-label="Quitar participante"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={addParticipant}
          className="text-sm font-medium text-emerald-600 hover:underline"
        >
          + Añadir participante
        </button>
      </fieldset>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        {isPending ? "Creando..." : "Crear grupo"}
      </button>
    </form>
  );
}
