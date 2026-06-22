"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCampaign(formData: FormData) {
  const name = (formData.get("name") as string)?.trim() || "Campaña sin título";
  const subject = (formData.get("subject") as string)?.trim() || null;
  const segmentId = (formData.get("segmentId") as string) || null;
  const schedule = formData.get("schedule") === "on";

  const company = await prisma.company.findFirst({ where: { slug: "cinepolis" } });
  if (!company) throw new Error("No hay empresa configurada. Ejecuta el seed.");

  // Estima destinatarios según el segmento elegido.
  let recipients = 0;
  if (segmentId) {
    recipients = await prisma.subscriber.count({
      where: { companyId: company.id, segments: { some: { segmentId } } },
    });
  } else {
    recipients = await prisma.subscriber.count({ where: { companyId: company.id, status: "subscribed" } });
  }

  const campaign = await prisma.campaign.create({
    data: {
      companyId: company.id,
      name,
      subject,
      sender: company.emailSender ?? `${company.name} <${company.email ?? "hola@cine.es"}>`,
      segmentId: segmentId || null,
      status: schedule ? "scheduled" : "draft",
      scheduledAt: schedule ? new Date(Date.now() + 24 * 3600 * 1000) : null,
      recipients,
    },
  });

  revalidatePath("/campaigns");
  redirect(`/campaigns/${campaign.id}`);
}

export async function deleteCampaign(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.campaign.delete({ where: { id } });
  revalidatePath("/campaigns");
  redirect("/campaigns");
}
