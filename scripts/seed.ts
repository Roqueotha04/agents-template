import "./load-env";
import { sql } from "drizzle-orm";
import { hashPassword } from "@/lib/auth/password";
import { BRAND_NAME } from "@/lib/brand";
import { getDb } from "@/lib/db/client";
import { admins, faqEntries, products } from "@/lib/db/schema";
import { SEED_CATALOG } from "./data/seed-catalog";
import { SEED_FAQ } from "./data/seed-faq";

function readRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta ${name} en .env.local`);
  return value;
}

async function seedAdmin() {
  const email = readRequiredEnv("ADMIN_EMAIL").toLowerCase();
  const passwordHash = await hashPassword(readRequiredEnv("ADMIN_PASSWORD"));
  const name = process.env.ADMIN_NAME ?? `Administración ${BRAND_NAME}`;

  await getDb()
    .insert(admins)
    .values({ email, name, passwordHash })
    .onConflictDoUpdate({ target: admins.email, set: { name, passwordHash } });

  console.log(`Admin listo: ${email}`);
}

async function seedCatalog() {
  const syncedProducts = await getDb()
    .insert(products)
    .values([...SEED_CATALOG])
    .onConflictDoUpdate({
      target: products.slug,
      set: {
        imageUrl: sql`coalesce(${products.imageUrl}, excluded.image_url)`,
        caffeineMg: sql`coalesce(${products.caffeineMg}, excluded.caffeine_mg)`,
        stockUnits: sql`case when ${products.stockUnits} = 0 then excluded.stock_units else ${products.stockUnits} end`,
      },
    })
    .returning({ name: products.name });

  console.log(`Catálogo sincronizado: ${syncedProducts.length} productos`);
}

async function seedFaq() {
  const existingQuestions = await getDb().select({ question: faqEntries.question }).from(faqEntries);
  const knownQuestions = new Set(existingQuestions.map((entry) => entry.question));
  const missingEntries = SEED_FAQ.filter((entry) => !knownQuestions.has(entry.question));

  if (missingEntries.length > 0) await getDb().insert(faqEntries).values([...missingEntries]);

  console.log(`Preguntas frecuentes nuevas: ${missingEntries.length} de ${SEED_FAQ.length}`);
}

async function seed() {
  await seedAdmin();
  await seedCatalog();
  await seedFaq();
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
