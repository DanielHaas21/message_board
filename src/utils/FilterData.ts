/**
 * Filters data by id, so that only new-non duplicate items are returned
 * @param prevData
 * @param newData
 * @returns new data without duplicates
 */
export function FilterDataById<T extends { id: number }>(
  prevData: T[],
  newData: T[]
): T[] {
  const ids = new Set(prevData.map((m) => m.id));
  const newOnes = newData.filter((m) => !ids.has(m.id));

  return newOnes;
}
