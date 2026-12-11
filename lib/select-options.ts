export function toSelectOptions<TKey extends string>(labels: Record<TKey, string>) {
  return (Object.entries(labels) as [TKey, string][]).map(([value, label]) => ({ value, label }));
}
