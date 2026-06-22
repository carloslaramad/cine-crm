"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { group: "Principal", items: [
    { href: "/", label: "Inicio", icon: "home" },
    { href: "/companies", label: "Empresas", icon: "building" },
    { href: "/venues", label: "Venues", icon: "pin" },
    { href: "/subscribers", label: "Usuarios", icon: "users" },
  ]},
  { group: "Contenido", items: [
    { href: "/campaigns", label: "Campañas", icon: "send" },
    { href: "/templates", label: "Plantillas", icon: "template" },
  ]},
];

function Icon({ name }: { name: string }) {
  const p: Record<string, React.ReactNode> = {
    home: <><path d="M3 10.2 12 3l9 7.2" /><path d="M5 9v11h5v-6h4v6h5V9" /></>,
    building: <><rect x="4" y="3" width="10" height="18" rx="1.2" /><path d="M14 8h6v13" /><path d="M8 7h2M8 11h2M8 15h2" /></>,
    pin: <><path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></>,
    users: <><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0" /><path d="M16 5.4a3.2 3.2 0 0 1 0 6.2M16.5 14.6a5.5 5.5 0 0 1 4 5.4" /></>,
    send: <><path d="M21 3 10.5 13.5" /><path d="M21 3l-6.5 18-4-8-8-4L21 3z" /></>,
    template: <><rect x="3" y="4" width="18" height="16" rx="1.6" /><path d="M3 9h18M9 9v11" /></>,
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

export default function Sidebar() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <aside className="flex w-[258px] flex-none flex-col overflow-hidden border-r border-line bg-soft">
      <div className="flex items-center gap-[9px] px-[18px] pb-[14px] pt-[18px]">
        <div className="flex h-7 w-7 flex-none items-center justify-center gap-[3px] rounded-lg bg-ink">
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="h-1 w-1 rounded-full bg-white" />
        </div>
        <span className="text-[15.5px] font-bold tracking-tight">Marquesina</span>
      </div>

      <Link
        href="/campaigns/new"
        className="mx-3 mb-1 mt-[6px] flex items-center gap-[10px] rounded-[10px] border border-neutral-200 bg-white px-3 py-[9px] text-[13.5px] font-semibold hover:bg-neutral-100"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        Nueva campaña
      </Link>

      <nav className="flex flex-1 flex-col gap-[2px] overflow-auto p-3">
        {NAV.map((sec) => (
          <div key={sec.group}>
            <div className="px-3 pb-[5px] pt-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">{sec.group}</div>
            {sec.items.map((it) => {
              const on = isActive(it.href);
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={`flex items-center gap-[11px] rounded-[9px] px-3 py-[9px] text-sm ${
                    on ? "bg-neutral-200 font-semibold text-ink" : "font-medium text-neutral-700 hover:bg-neutral-200/60"
                  }`}
                >
                  <Icon name={it.icon} />
                  {it.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-line p-3">
        <Link href="/login" className="flex items-center gap-[10px] rounded-[9px] p-2 hover:bg-neutral-200/60">
          <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-lg bg-neutral-300 text-xs font-bold text-neutral-600">AN</span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-neutral-800">Ana Navarro</span>
            <span className="block text-[11.5px] text-neutral-400">Cinépolis · Admin</span>
          </span>
        </Link>
      </div>
    </aside>
  );
}
