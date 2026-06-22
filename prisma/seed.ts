import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Limpiando base de datos…");
  await prisma.emailDelivery.deleteMany();
  await prisma.subscriberSegment.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.template.deleteMany();
  await prisma.subscriber.deleteMany();
  await prisma.segment.deleteMany();
  await prisma.venue.deleteMany();
  await prisma.user.deleteMany();
  await prisma.company.deleteMany();

  // ---- Empresa principal (tenant de demo) ----
  const cinepolis = await prisma.company.create({
    data: {
      name: "Cinépolis",
      slug: "cinepolis",
      plan: "enterprise",
      taxId: "B12345678",
      address: "Gran Vía 57",
      city: "Madrid",
      postalCode: "28013",
      country: "España",
      countryCode: "ES",
      phone: "+34 910 000 000",
      email: "hola@cinepolis.es",
      active: true,
      emailUser: "smtp@cinepolis.es",
      emailSender: "Cinépolis <hola@cinepolis.es>",
      emailTls: true,
      locale: "es",
      metaPixelCode: "1029384756",
    },
  });

  const cinesa = await prisma.company.create({
    data: { name: "Cinesa", slug: "cinesa", plan: "enterprise", city: "Madrid", country: "España", countryCode: "ES", email: "hola@cinesa.es", emailSender: "Cinesa <hola@cinesa.es>" },
  });
  const yelmo = await prisma.company.create({
    data: { name: "Yelmo Cines", slug: "yelmo", plan: "pro", city: "Bilbao", country: "España", countryCode: "ES", email: "hola@yelmo.es", emailSender: "Yelmo <hola@yelmo.es>" },
  });
  const ocine = await prisma.company.create({
    data: { name: "Ocine", slug: "ocine", plan: "pro", city: "Barcelona", country: "España", countryCode: "ES", email: "hola@ocine.es" },
  });
  const renoir = await prisma.company.create({
    data: { name: "Renoir", slug: "renoir", plan: "starter", city: "Madrid", country: "España", countryCode: "ES", active: false },
  });

  // ---- Usuario de acceso ----
  await prisma.user.create({
    data: { companyId: cinepolis.id, name: "Ana Navarro", email: "ana@marquesina.io", role: "admin", lastLoginAt: new Date() },
  });

  // ---- Venues de Cinépolis ----
  const venuesData = [
    { name: "Gran Vía", city: "Madrid", address: "Gran Vía 57", screens: 14, capacity: 2840, status: "open", openYear: 2019, manager: "Javier Soler" },
    { name: "Diagonal", city: "Barcelona", address: "Av. Diagonal 3", screens: 11, capacity: 2190, status: "open", openYear: 2017, manager: "Marta Coll" },
    { name: "Aqua", city: "Valencia", address: "C. Menorca 19", screens: 9, capacity: 1760, status: "open", openYear: 2015, manager: "Raúl Ferri" },
    { name: "Nervión", city: "Sevilla", address: "C. Luis Montoto", screens: 8, capacity: 1540, status: "open", openYear: 2014, manager: "Carmen Ruiz" },
  ];
  const venues = [];
  for (const v of venuesData) {
    venues.push(await prisma.venue.create({ data: { ...v, companyId: cinepolis.id } }));
  }
  await prisma.venue.create({ data: { companyId: cinesa.id, name: "Plaza Río 2", city: "Madrid", screens: 15, capacity: 3020, status: "open", openYear: 2018, manager: "Inés Mora" } });
  await prisma.venue.create({ data: { companyId: ocine.id, name: "La Maquinista", city: "Barcelona", screens: 12, capacity: 2310, status: "open", openYear: 2016, manager: "Toni Bosch" } });
  await prisma.venue.create({ data: { companyId: yelmo.id, name: "Zubiarte", city: "Bilbao", screens: 7, capacity: 1320, status: "refurb", openYear: 2013, manager: "Aitor Lasa" } });

  // ---- Segmentos de Cinépolis ----
  const segNames = ["VIP", "Familias", "Estudiantes", "Socios Club", "Inactivos"];
  const segments: Record<string, { id: string }> = {};
  for (const n of segNames) {
    segments[n] = await prisma.segment.create({ data: { companyId: cinepolis.id, name: n, type: "manual" } });
  }

  // ---- Suscriptores ----
  const subsData = [
    { name: "Lucía Fernández", email: "lucia.f@gmail.com", status: "subscribed", origin: "Formulario web", bounces: 0, venueIdx: 0, tags: ["VIP", "Socios Club"] },
    { name: "Marc Oliveró", email: "marc.olivero@outlook.com", status: "subscribed", origin: "Importación", bounces: 1, venueIdx: 1, tags: ["Familias"] },
    { name: "Aisha Benali", email: "aisha.benali@gmail.com", status: "subscribed", origin: "Formulario web", bounces: 0, venueIdx: 2, tags: ["Estudiantes"] },
    { name: "Pedro Sanz", email: "p.sanz@yahoo.es", status: "bounced", origin: "Taquilla", bounces: 4, venueIdx: 3, tags: ["Inactivos"] },
    { name: "Greta Müller", email: "greta.m@gmail.com", status: "subscribed", origin: "Formulario web", bounces: 0, venueIdx: 0, tags: ["VIP"] },
    { name: "Tomás Ribeiro", email: "tomas.r@gmail.com", status: "subscribed", origin: "App móvil", bounces: 1, venueIdx: 1, tags: ["Familias", "Socios Club"] },
    { name: "Nadia Haddad", email: "nadia.h@hotmail.com", status: "unsubscribed", origin: "Importación", bounces: 0, venueIdx: 2, tags: ["Estudiantes"] },
    { name: "Iván Petrov", email: "ivan.petrov@gmail.com", status: "subscribed", origin: "Formulario web", bounces: 0, venueIdx: 0, tags: ["VIP", "Familias"] },
  ];
  for (const sd of subsData) {
    const sub = await prisma.subscriber.create({
      data: {
        companyId: cinepolis.id,
        venueId: venues[sd.venueIdx].id,
        name: sd.name,
        email: sd.email,
        status: sd.status,
        origin: sd.origin,
        bounces: sd.bounces,
        lastContactAt: new Date(),
      },
    });
    for (const t of sd.tags) {
      await prisma.subscriberSegment.create({ data: { subscriberId: sub.id, segmentId: segments[t].id } });
    }
  }

  // ---- Plantillas ----
  const heroBlocks = JSON.stringify([
    { id: "b1", type: "image", height: 280, caption: "Imagen · 600 × 320" },
    { id: "b2", type: "heading", text: "Dune: Parte Tres", align: "center", size: 27 },
    { id: "b3", type: "text", text: "ESTRENO · 18 DE JULIO", align: "center", muted: true },
    { id: "b4", type: "text", text: "Como Socio Club tienes acceso anticipado a la preventa de entradas.", align: "left" },
    { id: "b5", type: "button", text: "Comprar entradas", link: "cinepolis.es/dune", bg: "#161616", radius: 8, align: "center" },
  ]);
  const tplData = [
    { name: "Estreno destacado", category: "Promoción", blocks: heroBlocks },
    { name: "Newsletter mensual", category: "Newsletter" },
    { name: "Oferta 2x1", category: "Promoción" },
    { name: "Confirmación de compra", category: "Transaccional" },
    { name: "Reactivación", category: "Ciclo de vida" },
  ];
  for (const t of tplData) {
    await prisma.template.create({ data: { companyId: cinepolis.id, name: t.name, category: t.category, blocks: t.blocks ?? "[]" } });
  }

  // ---- Campañas ----
  const campData = [
    { name: "Estreno: Dune Parte Tres — Preventa", status: "sent", recipients: 48200, sent: 48200, opens: 29884, clicks: 8676, subject: "🎬 Dune: Parte Tres ya tiene fecha", segment: "Socios Club" },
    { name: "Martes de Cine · 2x1", status: "sent", recipients: 112400, sent: 112400, opens: 60696, clicks: 23604, subject: "Hoy es martes: 2x1 en todas las salas", segment: "Familias" },
    { name: "Newsletter Junio · Cartelera", status: "sent", recipients: 198200, sent: 198200, opens: 93154, clicks: 21802, subject: "Tu cartelera de junio", segment: null },
    { name: "Sorteo Entradas Premiere", status: "scheduled", recipients: 52000, scheduledAt: new Date(Date.now() + 3 * 864e5), subject: "Gana entradas para la premiere", segment: "VIP" },
    { name: "Club VIP · Acceso anticipado", status: "scheduled", recipients: 9800, scheduledAt: new Date(Date.now() + 6 * 864e5), subject: "Acceso anticipado solo para ti", segment: "VIP" },
    { name: "Reactivación · Te echamos de menos", status: "draft", recipients: 0, subject: "Te echamos de menos", segment: "Inactivos" },
  ];
  for (const c of campData) {
    await prisma.campaign.create({
      data: {
        companyId: cinepolis.id,
        name: c.name,
        status: c.status,
        recipients: c.recipients,
        sent: c.sent ?? 0,
        opens: c.opens ?? 0,
        clicks: c.clicks ?? 0,
        subject: c.subject,
        sender: "Cinépolis <hola@cinepolis.es>",
        scheduledAt: c.scheduledAt ?? null,
        segmentId: c.segment ? segments[c.segment].id : null,
        blocks: heroBlocks,
      },
    });
  }

  console.log("✅ Seed completado.");
  console.log(`   Empresas: ${await prisma.company.count()}`);
  console.log(`   Venues: ${await prisma.venue.count()}`);
  console.log(`   Suscriptores: ${await prisma.subscriber.count()}`);
  console.log(`   Campañas: ${await prisma.campaign.count()}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
