import { prisma } from "@/lib/prisma";
import { Card, StatCard, Tag, StatusText } from "@/components/ui";
import { subStatus, initials, formatDate, relativeDate } from "@/lib/format";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function SubscriberDetail({ params }: { params: { id: string } }) {
  const u = await prisma.subscriber.findUnique({
    where: { id: params.id },
    include: {
      company: true,
      venue: true,
      segments: { include: { segment: true } },
      _count: { select: { deliveries: true } },
    },
  });
  if (!u) notFound();
  const st = subStatus(u.status);

  return (
    <section className="mx-auto max-w-[1180px] p-[26px_40px_64px]">
      <Link href="/subscribers" className="mb-5 inline-flex items-center gap-[6px] text-[13.5px] font-medium text-neutral-500 hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        Usuarios
      </Link>

      <div className="mb-[26px] flex items-center gap-4">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-neutral-200 text-lg font-bold text-neutral-600">{initials(u.name)}</span>
        <div className="flex-1">
          <div className="flex items-center gap-[10px]">
            <h1 className="m-0 text-[23px] font-semibold tracking-tight">{u.name}</h1>
            <StatusText {...st} />
          </div>
          <p className="m-0 mt-[5px] text-[13.5px] text-neutral-500">{u.email} · {u.company.name}</p>
        </div>
        <button className="flex-none rounded-[9px] border border-neutral-300 bg-white px-[15px] py-[9px] text-sm font-medium hover:bg-neutral-50">Enviar email</button>
      </div>

      <div className="mb-[18px] grid grid-cols-4 gap-4">
        <StatCard label="Campañas recibidas" value={String(u._count.deliveries)} />
        <StatCard label="Rebotes" value={String(u.bounces)} />
        <StatCard label="Cine habitual" value={u.venue?.name ?? "—"} />
        <StatCard label="Consentimiento" value={u.consent ? "Sí" : "No"} />
      </div>

      <Card className="max-w-[460px] p-[18px_20px]">
        <div className="mb-[14px] text-[14.5px] font-semibold">Detalles</div>
        {[
          ["Alta", formatDate(u.subscribedAt)],
          ["Último contacto", relativeDate(u.lastContactAt)],
          ["Origen", u.origin ?? "—"],
          ["Empresa", u.company.name],
        ].map(([k, v], i) => (
          <div key={k} className="flex justify-between border-b border-neutral-100 py-2">
            <span className="text-[13px] text-neutral-400">{k}</span>
            <span className="text-[13.5px]">{v}</span>
          </div>
        ))}
        <div className="pt-3">
          <span className="mb-2 block text-[13px] text-neutral-400">Segmentos</span>
          <span className="flex flex-wrap gap-[5px]">{u.segments.map((s) => <Tag key={s.segmentId}>{s.segment.name}</Tag>)}</span>
        </div>
      </Card>
    </section>
  );
}
