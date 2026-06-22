import { prisma } from "@/lib/prisma";
import { Card, StatCard, Chip, StatusText, Avatar } from "@/components/ui";
import { compact, companyStatus, PLAN_LABEL, initials, formatDate } from "@/lib/format";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function CompanyDetail({ params }: { params: { id: string } }) {
  const c = await prisma.company.findUnique({
    where: { id: params.id },
    include: {
      venues: { orderBy: { subscribers: { _count: "desc" } }, take: 5, include: { _count: { select: { subscribers: true } } } },
      _count: { select: { venues: true, subscribers: true, campaigns: true } },
    },
  });
  if (!c) notFound();

  const activeCamps = await prisma.campaign.count({ where: { companyId: c.id, status: { in: ["scheduled", "sending"] } } });
  const st = companyStatus(c.active);

  return (
    <section className="mx-auto max-w-[1180px] p-[26px_40px_64px]">
      <Link href="/companies" className="mb-5 inline-flex items-center gap-[6px] text-[13.5px] font-medium text-neutral-500 hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        Empresas
      </Link>

      <div className="mb-[26px] flex items-center gap-4">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-[14px] bg-neutral-200 text-lg font-bold text-neutral-600">{initials(c.name)}</span>
        <div className="flex-1">
          <div className="flex items-center gap-[10px]">
            <h1 className="m-0 text-[23px] font-semibold tracking-tight">{c.name}</h1>
            <Chip>{PLAN_LABEL[c.plan] ?? c.plan}</Chip>
            <StatusText {...st} />
          </div>
          <p className="m-0 mt-[5px] text-[13.5px] text-neutral-500">{c._count.venues} cines · {compact(c._count.subscribers)} suscriptores</p>
        </div>
        <button className="flex-none rounded-[9px] border border-neutral-300 bg-white px-[15px] py-[9px] text-sm font-medium hover:bg-neutral-50">Editar</button>
      </div>

      <div className="mb-[18px] grid grid-cols-4 gap-4">
        <StatCard label="Cines" value={String(c._count.venues)} />
        <StatCard label="Suscriptores" value={compact(c._count.subscribers)} />
        <StatCard label="Campañas activas" value={String(activeCamps)} />
        <StatCard label="Campañas totales" value={String(c._count.campaigns)} />
      </div>

      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <Card className="overflow-hidden">
          <div className="border-b border-line p-[15px_20px] text-[14.5px] font-semibold">Venues</div>
          {c.venues.length === 0 ? (
            <div className="p-[15px_20px] text-sm text-neutral-400">Sin venues</div>
          ) : c.venues.map((v) => (
            <Link key={v.id} href={`/venues/${v.id}`} className="flex items-center justify-between border-b border-neutral-100 p-[13px_20px] hover:bg-neutral-50">
              <span className="text-sm">{v.city} · {v.name}</span>
              <span className="text-[13px] text-neutral-400">{compact(v._count.subscribers)} suscriptores</span>
            </Link>
          ))}
        </Card>
        <Card className="p-[18px_20px]">
          <div className="mb-[14px] text-[14.5px] font-semibold">Información</div>
          {[
            ["Contacto", c.email ?? "—"],
            ["Ciudad", c.city ?? "—"],
            ["NIF", c.taxId ?? "—"],
            ["Plan", PLAN_LABEL[c.plan] ?? c.plan],
            ["Alta", formatDate(c.createdAt)],
          ].map(([k, v], i, arr) => (
            <div key={k} className={`flex justify-between py-2 ${i < arr.length - 1 ? "border-b border-neutral-100" : ""}`}>
              <span className="text-[13px] text-neutral-400">{k}</span>
              <span className="text-[13.5px]">{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}
