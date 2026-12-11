import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { faqEntries } from "@/lib/db/schema";

export interface FaqSearchResult {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const DEFAULT_RESULT_LIMIT = 4;
const MIN_KEYWORD_LENGTH = 4;

const faqResultColumns = {
  id: faqEntries.id,
  question: faqEntries.question,
  answer: faqEntries.answer,
  category: faqEntries.category,
};

function extractKeywords(query: string): string[] {
  return query
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9ñ]+/)
    .filter((word) => word.length >= MIN_KEYWORD_LENGTH);
}

async function searchByFullText(query: string, limit: number) {
  const tsQuery = sql`websearch_to_tsquery('spanish', ${query})`;
  const orQuery = sql`to_tsquery('spanish', coalesce(nullif(array_to_string(array(
    select quote_literal(lexeme) from unnest(tsvector_to_array(to_tsvector('spanish', ${query}))) as lexeme
  ), ' | '), ''), 'sin_coincidencias'))`;
  const rank = sql`greatest(ts_rank(${faqEntries.search}, ${tsQuery}), ts_rank(${faqEntries.search}, ${orQuery}))`;

  return getDb()
    .select(faqResultColumns)
    .from(faqEntries)
    .where(
      and(
        eq(faqEntries.isActive, true),
        sql`(${faqEntries.search} @@ ${tsQuery} or ${faqEntries.search} @@ ${orQuery})`,
      ),
    )
    .orderBy(desc(rank))
    .limit(limit);
}

async function searchByKeywords(query: string, limit: number) {
  const keywords = extractKeywords(query);
  if (keywords.length === 0) return [];
  const matchesAnyKeyword = or(
    ...keywords.flatMap((keyword) => [
      ilike(faqEntries.keywords, `%${keyword}%`),
      ilike(faqEntries.question, `%${keyword}%`),
    ]),
  );

  return getDb()
    .select(faqResultColumns)
    .from(faqEntries)
    .where(and(eq(faqEntries.isActive, true), matchesAnyKeyword))
    .limit(limit);
}

export async function searchFaq(query: string, limit = DEFAULT_RESULT_LIMIT): Promise<FaqSearchResult[]> {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) return [];
  const fullTextResults = await searchByFullText(trimmedQuery, limit);
  if (fullTextResults.length > 0) return fullTextResults;
  return searchByKeywords(trimmedQuery, limit);
}
