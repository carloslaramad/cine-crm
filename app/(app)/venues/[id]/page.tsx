import { prisma } from "@/lib/prisma";
import { Card, StatCard, Chip, StatusText } from "@/components/ui";
import { compact, venueStatus } from "@/lib/format";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function VenueDetail({ params }: { params: { id: string } }) {
  const v = await prisma.venue.findUnique({
    where: { id: params.id },
    include: { company: true, _count: { select: { subscribers: true } } },
  });
  if (!v) notFound();
  const st = venueStatus(v.status);

  return (
    <section className="mx-auto max-w-[1180px] p-[26px_40px_64px]">
      <Link href="/venues" className="mb-5 inline-flex items-center gap-[6px] text-[13.5px] font-medium text-neutral-500 hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        Venues
      </Link>

      <div className="mb-[26px] flex items-center gap-4">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-[14px] bg-neutral-200 text-neutral-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-[10px]">
            <h1 className="m-0 text-[23px] font-semibold tracking-tight">{v.company.name} {v.name}</h1>
            <Chip>{v.company.name}</Chip>
            <StatusText {...st} />
          </div>
          <p className="m-0 mt-[5px] text-[13.5px] text-neutral-500">{v.address ?? "—"}, {v.city} · {v.screens} salas</p>
        </div>
        <button className="flex-none rounded-[9px] border border-neutral-300 bg-white px-[15px] py-[9px] text-sm font-medium hover:bg-neutral-50">Editar</button>
      </div>

      <div className="mb-[18px] grid grid-cols-4 gap-4">
        <StatCard label="Salas" value={String(v.screens)} />
        <StatCard label="Aforo" value={compact(v.capacity)} />
        <StatCard label="Suscriptores" value={compact(v._count.subscribers)} />
        <StatCard label="Apertura" value={v.openYear ? String(v.openYear) : "—"} />
      </div>

      <Card className="max-w-[460px] p-[18px_20px]">
        <div className="mb-[14px] text-[14.5px] font-semibold">Información</div>
        {[
          ["Dirección", v.address ?? "—"],
          ["Ciudad", v.city ?? "—"],
          ["Empresa", v.company.name],
          ["Apertura", v.openYear ? String(v.openYear) : "—"],
          ["Responsable", v.manager ?? "—"],
        ].map(([k, val], i, arr) => (
          <div key={k} className={`flex justify-between py-2 ${i < arr.length - 1 ? "border-b border-neutral-100" : ""}`}>
            <span className="text-[13px] text-neutral-400">{k}</span>
            <span className="text-[13.5px]">{val}</span>
          </div>
        ))}
      </Card>
    </section>
  );
}
