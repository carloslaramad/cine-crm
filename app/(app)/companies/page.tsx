import { prisma } from "@/lib/prisma";
import { PageHeader, PrimaryButton, PlusIcon, Avatar, Chip, StatusText } from "@/components/ui";
import { compact, companyStatus, PLAN_LABEL, initials } from "@/lib/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CompaniesPage() {
  const companies = await prisma.company.findMany({
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { venues: true, subscribers: true } } },
  });

  return (
    <section className="mx-auto max-w-[1180px] p-[30px_40px_64px]">
      <PageHeader
        title="Empresas"
        subtitle={`${companies.length} cadenas de cine`}
        action={<PrimaryButton><PlusIcon /> Añadir empresa</PrimaryButton>}
      />
      <div className="overflow-hidden rounded-[14px] border border-line bg-white">
        <div className="grid grid-cols-[minmax(0,2fr)_90px_130px_120px_120px_24px] items-center gap-4 border-b border-line p-[12px_22px] text-[11.5px] font-semibold uppercase tracking-wide text-neutral-400">
          <span>Empresa</span>
          <span className="text-right">Cines</span>
          <span className="text-right">Suscriptores</span>
          <span>Plan</span>
          <span>Estado</span>
          <span />
        </div>
        {companies.map((c) => {
          const st = companyStatus(c.active);
          return (
            <Link key={c.id} href={`/companies/${c.id}`} className="grid grid-cols-[minmax(0,2fr)_90px_130px_120px_120px_24px] items-center gap-4 border-b border-neutral-100 p-[14px_22px] hover:bg-neutral-50">
              <span className="flex items-center gap-3">
                <Avatar text={initials(c.name)} />
                <span className="text-sm font-semibold">{c.name}</span>
              </span>
              <span className="text-right text-[13.5px] text-neutral-600">{c._count.venues}</span>
              <span className="text-right text-[13.5px] text-neutral-600">{compact(c._count.subscribers)}</span>
              <span><Chip>{PLAN_LABEL[c.plan] ?? c.plan}</Chip></span>
              <StatusText {...st} />
              <span className="flex text-neutral-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
