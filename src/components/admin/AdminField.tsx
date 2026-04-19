import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

type BaseProps = {
  label: string;
  error?: string;
  hint?: string;
};

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & { as?: "input" };

type TextareaProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { as: "textarea" };

type SelectProps = BaseProps &
  SelectHTMLAttributes<HTMLSelectElement> & { as: "select"; children: React.ReactNode };

type AdminFieldProps = InputProps | TextareaProps | SelectProps;

const inputClass =
  "w-full rounded-xl border border-[var(--color-border)] bg-white px-3 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-[var(--color-text-light)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition";

export function AdminField(props: AdminFieldProps) {
  const { label, error, hint, as = "input", ...rest } = props;

  return (
    <div className="grid gap-1.5">
      <label className="text-sm font-medium text-[var(--color-primary)]">{label}</label>
      {as === "textarea" ? (
        <textarea
          className={`${inputClass} resize-y`}
          rows={4}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : as === "select" ? (
        <select
          className={inputClass}
          {...(rest as SelectHTMLAttributes<HTMLSelectElement>)}
        >
          {(rest as SelectProps).children}
        </select>
      ) : (
        <input className={inputClass} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {hint && !error && <p className="text-xs text-[var(--color-text-muted)]">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
