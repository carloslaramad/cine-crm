import { prisma } from "@/lib/prisma";
import { PageHeader, PrimaryButton, PlusIcon, Chip } from "@/components/ui";
import { relativeDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const company = await prisma.company.findFirst({ where: { slug: "cinepolis" } });
  const templates = company
    ? await prisma.template.findMany({ where: { companyId: company.id }, orderBy: { updatedAt: "desc" } })
    : [];

  return (
    <section className="mx-auto max-w-[1180px] p-[30px_40px_64px]">
      <PageHeader
        title="Plantillas"
        subtitle="Diseños reutilizables para tus campañas"
        action={<PrimaryButton><PlusIcon /> Nueva plantilla</PrimaryButton>}
      />
      <div className="grid grid-cols-3 gap-[18px]">
        {templates.map((t) => (
          <div key={t.id} className="overflow-hidden rounded-[14px] border border-line bg-white transition hover:-translate-y-[3px] hover:shadow-lg">
            <div className="flex h-[152px] flex-col gap-2 border-b border-line bg-neutral-100 p-[18px]">
              <div className="h-[14px] w-1/2 rounded-[3px] bg-neutral-300" />
              <div className="flex-1 rounded-[5px] bg-neutral-200" />
              <div className="h-2 w-4/5 rounded-[3px] bg-neutral-300" />
              <div className="h-2 w-3/5 rounded-[3px] bg-neutral-200" />
              <div className="mt-[2px] h-[22px] w-2/5 rounded-[5px] bg-neutral-300" />
            </div>
            <div className="p-[14px_16px]">
              <span className="text-sm font-semibold">{t.name}</span>
              <div className="mt-[9px] flex items-center gap-2">
                <Chip>{t.category}</Chip>
                <span className="text-xs text-neutral-400">{relativeDate(t.updatedAt)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
