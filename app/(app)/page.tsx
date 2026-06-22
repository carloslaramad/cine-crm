import { prisma } from "@/lib/prisma";
import { PageHeader, Card, PrimaryButton, PlusIcon, StatusChip } from "@/components/ui";
import { compact, pct, campaignStatus } from "@/lib/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getCompany() {
  return prisma.company.findFirst({ where: { slug: "cinepolis" } });
}

export default async function DashboardPage() {
  const company = await getCompany();
  if (!company) {
    return (
      <section className="mx-auto max-w-[1180px] p-[30px_40px]">
        <h1 className="text-xl font-semibold">Sin datos</h1>
        <p className="mt-2 text-sm text-neutral-500">Ejecuta <code className="rounded bg-neutral-100 px-1">npm run setup</code> para crear y poblar la base de datos.</p>
      </section>
    );
  }
  const cid = company.id;

  const [subCount, campaigns, segments] = await Promise.all([
    prisma.subscriber.count({ where: { companyId: cid } }),
    prisma.campaign.findMany({ where: { companyId: cid }, orderBy: { createdAt: "desc" } }),
    prisma.segment.findMany({ where: { companyId: cid }, include: { _count: { select: { subscribers: true } } } }),
  ]);

  const sent = campaigns.filter((c) => c.status === "sent");
  const totalSent = sent.reduce((a, c) => a + c.sent, 0);
  const totalOpens = sent.reduce((a, c) => a + c.opens, 0);
  const totalClicks = sent.reduce((a, c) => a + c.clicks, 0);
  const segTotal = segments.reduce((a, s) => a + s._count.subscribers, 0) || 1;

  const kpis = [
    { label: "Suscriptores totales", value: compact(subCount) },
    { label: "Campañas enviadas", value: String(sent.length) },
    { label: "Apertura media", value: pct(totalOpens, totalSent) },
    { label: "Clics media", value: pct(totalClicks, totalSent) },
  ];

  const bars = sent.slice(0, 6).reverse();
  const maxRate = Math.max(...bars.map((c) => (c.sent ? c.opens / c.sent : 0)), 0.01);

  return (
    <section className="mx-auto max-w-[1180px] p-[30px_40px_64px]">
      <PageHeader
        title={`Buenas tardes, Ana`}
        subtitle="Resumen de actividad"
        action={<PrimaryButton href="/campaigns/new"><PlusIcon /> Nueva campaña</PrimaryButton>}
      />

      <div className="mb-[18px] grid grid-cols-4 gap-4">
        {kpis.map((k) => (
          <Card key={k.label} className="p-[18px]">
            <div className="mb-[10px] text-[13px] text-neutral-500">{k.label}</div>
            <div className="text-[27px] font-semibold tracking-tight">{k.value}</div>
          </Card>
        ))}
      </div>

      <div className="mb-[18px] grid grid-cols-[1.7fr_1fr] gap-4">
        <Card className="p-[20px_22px]">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold">Tasa de apertura</span>
            <span className="text-[12.5px] text-neutral-400">Últimas campañas</span>
          </div>
          <div className="mt-6 flex h-[150px] items-end gap-[14px]">
            {bars.length === 0 ? <span className="text-sm text-neutral-400">Sin campañas enviadas</span> : bars.map((c) => (
              <div key={c.id} className="flex h-full flex-1 flex-col items-center justify-end gap-[9px]">
                <div className="w-full max-w-[42px] rounded-t-md bg-ink" style={{ height: `${((c.sent ? c.opens / c.sent : 0) / maxRate) * 100}%` }} title={pct(c.opens, c.sent)} />
                <span className="text-[11.5px] text-neutral-400">{pct(c.opens, c.sent)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-[20px_22px]">
          <span className="text-[15px] font-semibold">Segmentos</span>
          <div className="mt-[18px] flex flex-col gap-[14px]">
            {segments.map((g) => {
              const p = Math.round((g._count.subscribers / segTotal) * 100);
              return (
                <div key={g.id}>
                  <div className="mb-[6px] flex justify-between text-[13px]">
                    <span>{g.name}</span>
                    <span className="text-neutral-400">{p}%</span>
                  </div>
                  <div className="h-[6px] overflow-hidden rounded-[3px] bg-neutral-100">
                    <div className="h-full rounded-[3px] bg-ink" style={{ width: `${p}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-line p-[16px_22px]">
          <span className="text-[15px] font-semibold">Campañas recientes</span>
          <Link href="/campaigns" className="rounded-lg border border-neutral-300 px-3 py-[6px] text-[13px] font-medium hover:bg-neutral-50">Ver todas</Link>
        </div>
        {campaigns.slice(0, 5).map((c) => {
          const st = campaignStatus(c.status);
          return (
            <Link key={c.id} href={`/campaigns/${c.id}`} className="grid grid-cols-[minmax(0,2.4fr)_120px_110px_90px_90px] items-center gap-4 border-b border-neutral-100 p-[14px_22px] hover:bg-neutral-50">
              <span className="truncate text-sm font-medium">{c.name}</span>
              <StatusChip {...st} />
              <span className="text-right text-[13.5px] text-neutral-600">{c.recipients ? compact(c.recipients) : "—"}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{pct(c.opens, c.sent)}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{pct(c.clicks, c.sent)}</span>
            </Link>
          );
        })}
      </Card>
    </section>
  );
}
