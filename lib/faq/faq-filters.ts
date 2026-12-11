import { z } from "zod";
import { faqCategoryEnum, type FaqCategory } from "@/lib/db/schema";

export const FAQ_LIST_PATH = "/agente/faq";

export interface FaqFilters {
  category?: FaqCategory;
  testQuery?: string;
}

const searchParamsSchema = z.object({
  categoria: z.enum(faqCategoryEnum.enumValues).optional().catch(undefined),
  probar: z.string().trim().max(200).optional().catch(undefined),
});

export function parseFaqFilters(searchParams: Record<string, string | string[] | undefined>): FaqFilters {
  const { categoria, probar } = searchParamsSchema.parse(searchParams);
  return { category: categoria, testQuery: probar || undefined };
}

export function buildFaqFilterHref(filters: FaqFilters): string {
  const params = new URLSearchParams();
  if (filters.category) params.set("categoria", filters.category);
  if (filters.testQuery) params.set("probar", filters.testQuery);
  const query = params.toString();
  return query ? `${FAQ_LIST_PATH}?${query}` : FAQ_LIST_PATH;
}
