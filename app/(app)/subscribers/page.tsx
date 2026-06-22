import { prisma } from "@/lib/prisma";
import { PageHeader, GhostButton, Tag, StatusText } from "@/components/ui";
import { pct, subStatus, initials, relativeDate } from "@/lib/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function SubscribersPage({ searchParams }: { searchParams: { seg?: string } }) {
  const seg = searchParams.seg ?? "Todos";

  const company = await prisma.company.findFirst({ where: { slug: "cinepolis" } });
  const segments = company ? await prisma.segment.findMany({ where: { companyId: company.id } }) : [];

  const subs = await prisma.subscriber.findMany({
    where: {
      companyId: company?.id,
      ...(seg !== "Todos" ? { segments: { some: { segment: { name: seg } } } } : {}),
    },
    orderBy: { name: "asc" },
    include: { segments: { include: { segment: true } } },
  });

  const pills = ["Todos", ...segments.map((s) => s.name)];

  return (
    <section className="mx-auto max-w-[1180px] p-[30px_40px_64px]">
      <PageHeader
        title="Usuarios"
        subtitle={`${subs.length} suscriptores`}
        action={<GhostButton>Importar contactos</GhostButton>}
      />
      <div className="mb-[18px] flex flex-wrap gap-[7px]">
        {pills.map((p) => (
          <Link
            key={p}
            href={p === "Todos" ? "/subscribers" : `/subscribers?seg=${encodeURIComponent(p)}`}
            className={`rounded-lg px-[13px] py-[6px] text-[13px] ${seg === p ? "bg-ink font-semibold text-white" : "bg-neutral-100 font-medium text-neutral-700 hover:bg-neutral-200"}`}
          >
            {p}
          </Link>
        ))}
      </div>
      <div className="overflow-hidden rounded-[14px] border border-line bg-white">
        <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_120px_90px_130px] items-center gap-4 border-b border-line p-[12px_22px] text-[11.5px] font-semibold uppercase tracking-wide text-neutral-400">
          <span>Contacto</span><span>Etiquetas</span><span>Estado</span><span className="text-right">Rebotes</span><span className="text-right">Último contacto</span>
        </div>
        {subs.map((u) => {
          const st = subStatus(u.status);
          return (
            <Link key={u.id} href={`/subscribers/${u.id}`} className="grid grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_120px_90px_130px] items-center gap-4 border-b border-neutral-100 p-[13px_22px] hover:bg-neutral-50">
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full bg-neutral-200 text-xs font-bold text-neutral-600">{initials(u.name)}</span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{u.name}</span>
                  <span className="block truncate text-[12.5px] text-neutral-400">{u.email}</span>
                </span>
              </span>
              <span className="flex flex-wrap gap-[5px]">{u.segments.map((s) => <Tag key={s.segmentId}>{s.segment.name}</Tag>)}</span>
              <StatusText {...st} />
              <span className="text-right text-[13.5px] text-neutral-600">{u.bounces}</span>
              <span className="text-right text-[13px] text-neutral-400">{relativeDate(u.lastContactAt)}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
