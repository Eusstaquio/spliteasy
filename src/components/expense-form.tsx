"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import {
  createExpense,
  type ExpenseFormState,
} from "@/app/groups/[groupId]/expenses/actions";

type ExpenseFormProps = {
  groupId: string;
  currency: string;
  participants: { id: string; name: string }[];
};

const initialState: ExpenseFormState = { error: null };

export function ExpenseForm({ groupId, currency, participants }: ExpenseFormProps) {
  const createExpenseForGroup = createExpense.bind(null, groupId);
  const [state, formAction, isPending] = useActionState(createExpenseForGroup, initialState);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
      <label className="block space-y-1">
        <span className="text-sm font-medium">Description</span>
        <input
          name="description"
          required
          placeholder="Dinner, gas, groceries..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium">Amount ({currency})</span>
        <input
          name="amount"
          required
          inputMode="decimal"
          placeholder="0.00"
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm font-medium">Paid by</span>
        <select
          name="paidById"
          required
          defaultValue=""
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
        >
          <option value="" disabled>
            Choose a participant
          </option>
          {participants.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <p className="text-sm text-slate-500">
        It will be split equally among the {participants.length} participants.
      </p>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save expense"}
      </button>
    </form>
  );
}
