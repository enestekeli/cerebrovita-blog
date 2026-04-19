type Status = "PUBLISHED" | "DRAFT" | "archived" | "active" | "inactive" | "ADMIN" | "DOCTOR" | "MEMBER";

const config: Record<Status, { label: string; className: string }> = {
  PUBLISHED: { label: "Yayında", className: "bg-emerald-100 text-emerald-700" },
  DRAFT: { label: "Taslak", className: "bg-amber-100 text-amber-700" },
  archived: { label: "Arşivlendi", className: "bg-slate-100 text-slate-500" },
  active: { label: "Aktif", className: "bg-emerald-100 text-emerald-700" },
  inactive: { label: "Pasif", className: "bg-red-100 text-red-600" },
  ADMIN: { label: "Admin", className: "bg-purple-100 text-purple-700" },
  DOCTOR: { label: "Doktor", className: "bg-blue-100 text-blue-700" },
  MEMBER: { label: "Üye", className: "bg-slate-100 text-slate-600" },
};

export function AdminStatusBadge({ status }: { status: Status }) {
  const { label, className } = config[status] ?? config.DRAFT;
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}
