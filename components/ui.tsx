import Link from "next/link";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-5">
      <div>
        <h1 className="m-0 text-[25px] font-semibold tracking-tight">{title}</h1>
        {subtitle ? <p className="m-0 mt-1 text-sm text-neutral-500">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[14px] border border-line bg-white ${className}`}>{children}</div>;
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[14px] border border-line bg-white p-[16px_18px]">
      <div className="mb-2 text-[12.5px] text-neutral-500">{label}</div>
      <div className="text-[22px] font-semibold tracking-tight">{value}</div>
    </div>
  );
}

export function Dot({ color }: { color: string }) {
  return <span className="inline-block h-[7px] w-[7px] flex-none rounded-full" style={{ background: color }} />;
}

export function StatusText({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-[7px] text-[13px] text-neutral-700">
      <Dot color={dot} />
      {label}
    </span>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[7px] border border-neutral-300 px-[9px] py-[3px] text-xs font-medium text-neutral-600">
      {children}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-md bg-neutral-100 px-2 py-[2px] text-[11.5px] font-medium text-neutral-600">
      {children}
    </span>
  );
}

export function StatusChip({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <span className="inline-flex rounded-[7px] px-[10px] py-[3px] text-xs font-semibold" style={{ background: bg, color: fg }}>
      {label}
    </span>
  );
}

export function PrimaryButton({ children, href, type }: { children: React.ReactNode; href?: string; type?: "submit" | "button" }) {
  const cls =
    "inline-flex flex-none items-center gap-2 rounded-[10px] bg-ink px-4 py-[10px] text-sm font-semibold text-white hover:bg-neutral-800";
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type ?? "button"} className={cls}>{children}</button>;
}

export function GhostButton({ children, href }: { children: React.ReactNode; href?: string }) {
  const cls =
    "inline-flex flex-none items-center gap-2 rounded-[10px] border border-neutral-300 bg-white px-[15px] py-[10px] text-sm font-medium text-neutral-800 hover:bg-neutral-50";
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type="button" className={cls}>{children}</button>;
}

export function Avatar({ text, round = false }: { text: string; round?: boolean }) {
  return (
    <span
      className={`flex h-[34px] w-[34px] flex-none items-center justify-center bg-neutral-200 text-xs font-bold text-neutral-600 ${
        round ? "rounded-full" : "rounded-[9px]"
      }`}
    >
      {text}
    </span>
  );
}

export function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
