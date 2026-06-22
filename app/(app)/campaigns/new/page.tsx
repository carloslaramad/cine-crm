import { prisma } from "@/lib/prisma";
import { createCampaign } from "@/app/actions";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function NewCampaignPage() {
  const company = await prisma.company.findFirst({ where: { slug: "cinepolis" } });
  const segments = company
    ? await prisma.segment.findMany({ where: { companyId: company.id }, include: { _count: { select: { subscribers: true } } } })
    : [];

  return (
    <section className="mx-auto max-w-[680px] p-[30px_40px_64px]">
      <Link href="/campaigns" className="mb-5 inline-flex items-center gap-[6px] text-[13.5px] font-medium text-neutral-500 hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        Campañas
      </Link>
      <h1 className="m-0 mb-1 text-[25px] font-semibold tracking-tight">Nueva campaña</h1>
      <p className="m-0 mb-7 text-sm text-neutral-500">Configura el envío. Podrás diseñar el email en el siguiente paso.</p>

      <form action={createCampaign} className="flex flex-col gap-5">
        <label className="block">
          <span className="mb-[6px] block text-[13px] font-medium text-neutral-700">Nombre de la campaña</span>
          <input name="name" required defaultValue="" placeholder="p. ej. Estreno · Preventa de septiembre" className="w-full rounded-[10px] border border-neutral-300 px-3 py-[11px] text-sm outline-none focus:border-ink" />
        </label>

        <label className="block">
          <span className="mb-[6px] block text-[13px] font-medium text-neutral-700">Asunto</span>
          <input name="subject" placeholder="🎬 No te pierdas el estreno…" className="w-full rounded-[10px] border border-neutral-300 px-3 py-[11px] text-sm outline-none focus:border-ink" />
        </label>

        <label className="block">
          <span className="mb-[6px] block text-[13px] font-medium text-neutral-700">Segmento</span>
          <select name="segmentId" className="w-full rounded-[10px] border border-neutral-300 bg-white px-3 py-[11px] text-sm outline-none focus:border-ink">
            <option value="">Todos los suscriptores</option>
            {segments.map((s) => (
              <option key={s.id} value={s.id}>{s.name} · {s._count.subscribers} contactos</option>
            ))}
          </select>
        </label>

        <label className="flex items-center justify-between rounded-[10px] border border-neutral-200 bg-neutral-50 px-4 py-3">
          <span className="text-sm font-medium">Programar envío (en 24h)</span>
          <input type="checkbox" name="schedule" className="h-4 w-4 accent-black" />
        </label>

        <div className="flex items-center gap-3">
          <button type="submit" className="inline-flex items-center gap-2 rounded-[10px] bg-ink px-5 py-[11px] text-sm font-semibold text-white hover:bg-neutral-800">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 3 10.5 13.5" /><path d="M21 3l-6.5 18-4-8-8-4L21 3z" /></svg>
            Crear campaña
          </button>
          <Link href="/campaigns" className="rounded-[10px] border border-neutral-300 px-4 py-[11px] text-sm font-medium hover:bg-neutral-50">Cancelar</Link>
        </div>
      </form>
    </section>
  );
}
