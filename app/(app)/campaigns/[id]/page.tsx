import { prisma } from "@/lib/prisma";
import { Card, StatCard, StatusChip } from "@/components/ui";
import { compact, pct, campaignStatus, formatDate } from "@/lib/format";
import { deleteCampaign } from "@/app/actions";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Block = { id: string; type: string; text?: string; caption?: string; align?: string; bg?: string; radius?: number; size?: number; height?: number; muted?: boolean };

export default async function CampaignDetail({ params }: { params: { id: string } }) {
  const c = await prisma.campaign.findUnique({
    where: { id: params.id },
    include: { segment: true, company: true },
  });
  if (!c) notFound();
  const st = campaignStatus(c.status);

  let blocks: Block[] = [];
  try { blocks = JSON.parse(c.blocks); } catch {}

  return (
    <section className="mx-auto max-w-[1180px] p-[26px_40px_64px]">
      <Link href="/campaigns" className="mb-5 inline-flex items-center gap-[6px] text-[13.5px] font-medium text-neutral-500 hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        Campañas
      </Link>

      <div className="mb-[26px] flex items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-[10px]">
            <h1 className="m-0 text-[23px] font-semibold tracking-tight">{c.name}</h1>
            <StatusChip {...st} />
          </div>
          <p className="m-0 mt-[5px] text-[13.5px] text-neutral-500">{c.subject ?? "Sin asunto"} · {c.segment ? c.segment.name : "Todos los suscriptores"}</p>
        </div>
        <form action={deleteCampaign}>
          <input type="hidden" name="id" value={c.id} />
          <button className="flex-none rounded-[9px] border border-neutral-300 bg-white px-[15px] py-[9px] text-sm font-medium text-[#c0524c] hover:bg-neutral-50">Eliminar</button>
        </form>
      </div>

      <div className="mb-[18px] grid grid-cols-4 gap-4">
        <StatCard label="Destinatarios" value={c.recipients ? compact(c.recipients) : "—"} />
        <StatCard label="Enviados" value={c.sent ? compact(c.sent) : "—"} />
        <StatCard label="Apertura" value={pct(c.opens, c.sent)} />
        <StatCard label="Clics" value={pct(c.clicks, c.sent)} />
      </div>

      <div className="grid grid-cols-[1fr_1.3fr] gap-4">
        <Card className="p-[18px_20px]">
          <div className="mb-[14px] text-[14.5px] font-semibold">Detalles</div>
          {[
            ["Estado", st.label],
            ["Remitente", c.sender ?? "—"],
            ["Segmento", c.segment?.name ?? "Todos"],
            ["Programada", c.scheduledAt ? formatDate(c.scheduledAt) : "—"],
            ["Creada", formatDate(c.createdAt)],
          ].map(([k, v], i, arr) => (
            <div key={k} className={`flex justify-between py-2 ${i < arr.length - 1 ? "border-b border-neutral-100" : ""}`}>
              <span className="text-[13px] text-neutral-400">{k}</span>
              <span className="text-[13.5px]">{v}</span>
            </div>
          ))}
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-line p-[15px_20px] text-[14.5px] font-semibold">Vista previa del email</div>
          <div className="bg-neutral-100 p-5">
            <div className="mx-auto max-w-[420px] overflow-hidden rounded-md bg-white shadow-sm">
              <div className="border-b border-neutral-100 p-4 text-center text-[13px] font-bold tracking-wider">{c.company.name.toUpperCase()}</div>
              <div className="p-[20px_26px]">
                {blocks.length === 0 ? (
                  <p className="text-center text-sm text-neutral-400">Sin diseño todavía</p>
                ) : blocks.map((b) => {
                  if (b.type === "image") return <div key={b.id} className="my-2 flex h-28 items-center justify-center rounded bg-neutral-200 text-xs text-neutral-400">{b.caption ?? "Imagen"}</div>;
                  if (b.type === "heading") return <h2 key={b.id} className="my-2 font-bold text-neutral-900" style={{ textAlign: (b.align as any) ?? "left", fontSize: 20 }}>{b.text}</h2>;
                  if (b.type === "text") return <p key={b.id} className="my-2 text-[13px] leading-relaxed" style={{ textAlign: (b.align as any) ?? "left", color: b.muted ? "#8a8a8a" : "#444" }}>{b.text}</p>;
                  if (b.type === "button") return <div key={b.id} className="my-3 flex" style={{ justifyContent: b.align === "center" ? "center" : b.align === "right" ? "flex-end" : "flex-start" }}><span className="px-5 py-2 text-[13px] font-semibold text-white" style={{ background: b.bg ?? "#161616", borderRadius: b.radius ?? 8 }}>{b.text}</span></div>;
                  if (b.type === "divider") return <div key={b.id} className="my-3 h-px bg-neutral-200" />;
                  return null;
                })}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
