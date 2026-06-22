import { prisma } from "@/lib/prisma";
import { PageHeader, PrimaryButton, PlusIcon, StatusChip } from "@/components/ui";
import { compact, pct, campaignStatus, formatDate } from "@/lib/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

const FILTERS: { label: string; status?: string }[] = [
  { label: "Todas" },
  { label: "Enviadas", status: "sent" },
  { label: "Programadas", status: "scheduled" },
  { label: "Borradores", status: "draft" },
];

export default async function CampaignsPage({ searchParams }: { searchParams: { f?: string } }) {
  const f = searchParams.f ?? "Todas";
  const status = FILTERS.find((x) => x.label === f)?.status;

  const campaigns = await prisma.campaign.findMany({
    where: status ? { status } : {},
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="mx-auto max-w-[1180px] p-[30px_40px_64px]">
      <PageHeader
        title="Campañas"
        subtitle={`${campaigns.length} campañas`}
        action={<PrimaryButton href="/campaigns/new"><PlusIcon /> Nueva campaña</PrimaryButton>}
      />
      <div className="mb-[18px] flex gap-[7px]">
        {FILTERS.map((x) => (
          <Link key={x.label} href={x.label === "Todas" ? "/campaigns" : `/campaigns?f=${x.label}`} className={`rounded-lg px-[13px] py-[6px] text-[13px] ${f === x.label ? "bg-ink font-semibold text-white" : "bg-neutral-100 font-medium text-neutral-700 hover:bg-neutral-200"}`}>
            {x.label}
          </Link>
        ))}
      </div>
      <div className="overflow-hidden rounded-[14px] border border-line bg-white">
        <div className="grid grid-cols-[minmax(0,2.4fr)_130px_120px_90px_80px_120px] items-center gap-4 border-b border-line p-[12px_22px] text-[11.5px] font-semibold uppercase tracking-wide text-neutral-400">
          <span>Campaña</span><span>Estado</span><span className="text-right">Destinatarios</span><span className="text-right">Aperturas</span><span className="text-right">Clics</span><span className="text-right">Fecha</span>
        </div>
        {campaigns.map((c) => {
          const st = campaignStatus(c.status);
          return (
            <Link key={c.id} href={`/campaigns/${c.id}`} className="grid grid-cols-[minmax(0,2.4fr)_130px_120px_90px_80px_120px] items-center gap-4 border-b border-neutral-100 p-[15px_22px] hover:bg-neutral-50">
              <span className="truncate text-sm font-medium">{c.name}</span>
              <StatusChip {...st} />
              <span className="text-right text-[13.5px] text-neutral-600">{c.recipients ? compact(c.recipients) : "—"}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{pct(c.opens, c.sent)}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{pct(c.clicks, c.sent)}</span>
              <span className="text-right text-[13px] text-neutral-400">{c.status === "sent" ? formatDate(c.createdAt) : c.scheduledAt ? formatDate(c.scheduledAt) : "—"}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
