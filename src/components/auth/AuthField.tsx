type AuthFieldProps = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  autoComplete?: string;
  error?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
};

export function AuthField({
  name,
  label,
  type = "text",
  placeholder,
  defaultValue,
  autoComplete,
  error,
  required,
  options,
}: AuthFieldProps) {
  return (
    <label className="grid gap-2 text-sm text-[var(--color-primary)]">
      <span className="font-medium">{label}</span>
      {options ? (
        <select
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 outline-none transition focus:border-[var(--color-accent)] appearance-none cursor-pointer"
          defaultValue={defaultValue}
          name={name}
          required={required}
        >
          <option value="" disabled>
            {placeholder || "Seçiniz..."}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          autoComplete={autoComplete}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]"
          defaultValue={defaultValue}
          name={name}
          placeholder={placeholder}
          required={required}
          type={type}
        />
      )}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
