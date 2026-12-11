interface MatchableProduct {
  slug: string;
  name: string;
}

function normalizeProductText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ]+/g, " ")
    .trim();
}

function findSingleMatch<Product>(candidates: readonly Product[]): Product | null {
  return candidates.length === 1 ? candidates[0] : null;
}

export function findProductByReference<Product extends MatchableProduct>(
  catalog: readonly Product[],
  reference: string,
): Product | null {
  const normalizedReference = normalizeProductText(reference);
  if (!normalizedReference) return null;

  const exactMatch = catalog.find(
    (product) =>
      normalizeProductText(product.slug) === normalizedReference ||
      normalizeProductText(product.name) === normalizedReference,
  );
  if (exactMatch) return exactMatch;

  return findSingleMatch(
    catalog.filter((product) => normalizeProductText(product.name).includes(normalizedReference)),
  );
}
