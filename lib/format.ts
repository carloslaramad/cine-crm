// Formateadores y mapeos de presentación (es-ES).

export function compact(n: number): string {
  if (n >= 1000) return new Intl.NumberFormat("es-ES", { notation: "compact", maximumFractionDigits: 1 }).format(n);
  return new Intl.NumberFormat("es-ES").format(n);
}

export function pct(part: number, total: number): string {
  if (!total) return "—";
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format((part / total) * 100) + "%";
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function relativeDate(d: Date | null | undefined): string {
  if (!d) return "—";
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 864e5);
  if (days <= 0) return "Hoy";
  if (days === 1) return "Ayer";
  if (days < 7) return `Hace ${days} días`;
  if (days < 30) return `Hace ${Math.floor(days / 7)} sem.`;
  if (days < 365) return `Hace ${Math.floor(days / 30)} meses`;
  return `Hace ${Math.floor(days / 365)} años`;
}

export function formatDate(d: Date | null | undefined): string {
  if (!d) return "—";
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric" }).format(new Date(d));
}

// --- Mapeos de estado a etiqueta + color ---

export const PLAN_LABEL: Record<string, string> = { starter: "Starter", pro: "Pro", enterprise: "Enterprise" };

export function companyStatus(active: boolean) {
  return active ? { label: "Activa", dot: "#1f9d57" } : { label: "Pausada", dot: "#9b9b9b" };
}

export function venueStatus(s: string) {
  const map: Record<string, { label: string; dot: string }> = {
    open: { label: "Abierto", dot: "#1f9d57" },
    refurb: { label: "Reforma", dot: "#c79019" },
    closed: { label: "Cerrado", dot: "#9b9b9b" },
  };
  return map[s] ?? map.open;
}

export function subStatus(s: string) {
  const map: Record<string, { label: string; dot: string }> = {
    subscribed: { label: "Suscrito", dot: "#1f9d57" },
    bounced: { label: "Rebotado", dot: "#d4564f" },
    unsubscribed: { label: "Baja", dot: "#9b9b9b" },
  };
  return map[s] ?? map.subscribed;
}

export function campaignStatus(s: string) {
  const map: Record<string, { label: string; bg: string; fg: string }> = {
    sent: { label: "Enviada", bg: "#e8f3ec", fg: "#1a7a47" },
    scheduled: { label: "Programada", bg: "#fbf0df", fg: "#9a6b15" },
    sending: { label: "Enviando", bg: "#eef1fb", fg: "#3551a8" },
    draft: { label: "Borrador", bg: "#efefef", fg: "#6b6b6b" },
  };
  return map[s] ?? map.draft;
}
