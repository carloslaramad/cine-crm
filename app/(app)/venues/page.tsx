import { prisma } from "@/lib/prisma";
import { PageHeader, PrimaryButton, PlusIcon, StatCard, StatusText } from "@/components/ui";
import { compact, venueStatus } from "@/lib/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function VenuesPage() {
  const venues = await prisma.venue.findMany({
    orderBy: { capacity: "desc" },
    include: { company: true, _count: { select: { subscribers: true } } },
  });
  const totalScreens = venues.reduce((a, v) => a + v.screens, 0);
  const totalCap = venues.reduce((a, v) => a + v.capacity, 0);

  return (
    <section className="mx-auto max-w-[1180px] p-[30px_40px_64px]">
      <PageHeader
        title="Venues"
        subtitle={`${venues.length} cines en cartera`}
        action={<PrimaryButton><PlusIcon /> Añadir venue</PrimaryButton>}
      />
      <div className="mb-[18px] grid grid-cols-4 gap-4">
        <StatCard label="Venues" value={String(venues.length)} />
        <StatCard label="Salas totales" value={compact(totalScreens)} />
        <StatCard label="Aforo total" value={compact(totalCap)} />
        <StatCard label="Ciudades" value={String(new Set(venues.map((v) => v.city)).size)} />
      </div>
      <div className="overflow-hidden rounded-[14px] border border-line bg-white">
        <div className="grid grid-cols-[minmax(0,1.6fr)_150px_70px_90px_110px_110px_24px] items-center gap-4 border-b border-line p-[12px_22px] text-[11.5px] font-semibold uppercase tracking-wide text-neutral-400">
          <span>Venue</span><span>Empresa</span><span className="text-right">Salas</span><span className="text-right">Aforo</span><span className="text-right">Suscriptores</span><span>Estado</span><span />
        </div>
        {venues.map((v) => {
          const st = venueStatus(v.status);
          return (
            <Link key={v.id} href={`/venues/${v.id}`} className="grid grid-cols-[minmax(0,1.6fr)_150px_70px_90px_110px_110px_24px] items-center gap-4 border-b border-neutral-100 p-[13px_22px] hover:bg-neutral-50">
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[9px] bg-neutral-200 text-neutral-500">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{v.name}</span>
                  <span className="block text-[12.5px] text-neutral-400">{v.city}</span>
                </span>
              </span>
              <span className="truncate text-[13.5px] text-neutral-600">{v.company.name}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{v.screens}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{compact(v.capacity)}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{compact(v._count.subscribers)}</span>
              <StatusText {...st} />
              <span className="flex text-neutral-300"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
