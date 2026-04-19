"use client";

import { useFormState } from "react-dom";
import { generateDoctorAccessCodeAction } from "@/lib/admin-actions";

const initialState = { ok: false, message: "", code: undefined as string | undefined };

export function GenerateCodesForm() {
  const [state, formAction] = useFormState(generateDoctorAccessCodeAction, initialState);

  return (
    <div className="rounded-[28px] border border-[var(--color-border)] bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-[var(--color-primary)]">Yeni Doktor Kodu Oluştur</h2>
      <form action={formAction} className="grid gap-4">
        <div className="flex items-end gap-3">
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-[var(--color-text-muted)]" htmlFor="count">
              Adet (maks. 20)
            </label>
            <input
              className="w-28 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              defaultValue={1}
              id="count"
              max={20}
              min={1}
              name="count"
              type="number"
            />
          </div>
          <button
            className="rounded-xl bg-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            type="submit"
          >
            Oluştur
          </button>
        </div>

        {state.message ? (
          <div
            className={`rounded-2xl px-4 py-3 text-sm ${
              state.ok
                ? "bg-emerald-50 text-emerald-800"
                : "bg-red-50 text-red-700"
            }`}
          >
            <p className="mb-2 font-medium">{state.message}</p>
            {state.ok && state.code ? (
              <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-4 font-mono text-base font-bold tracking-widest text-[var(--color-primary)] shadow-inner">
                {state.code}
              </pre>
            ) : null}
          </div>
        ) : null}
      </form>

      <p className="mt-4 text-xs leading-6 text-[var(--color-text-muted)]">
        Oluşturulan kodlar{" "}
        <span className="font-semibold text-red-600">yalnızca bu ekranda bir kez görüntülenir</span>
        . Güvenli bir yere kopyalayın; veritabanında yalnızca karma hali saklanır.
      </p>
    </div>
  );
}
