/**
 * Small tools for changing single items of the main English texts.
 * They throw when an item doesn't exist, so a renamed page or a shorter list there is noticed here at once.
 */
type Change<T> = Partial<T> | ((old: T) => Partial<T>);

const apply = <T>(old: T, change: Change<T>): T => ({ ...old, ...(typeof change === "function" ? change(old) : change) });

/** Replaces items of a list by position, counted from 0. Pass a function to keep a part of the old item. */
export const at = <T>(list: T[], items: Record<number, T | ((old: T) => T)>): T[] => {
  const copy = list.slice();
  Object.keys(items).forEach((key) => {
    const i = Number(key), item = items[i];
    if (!(i in list)) throw new Error(`content/in: there is no item ${key} in a list of ${list.length} ("${JSON.stringify(list[0]).slice(0, 60)}")`);
    copy[i] = typeof item === "function" ? (item as (old: T) => T)(list[i]) : item;
  });
  return copy;
};

/** Changes entries of a record, found by their key. */
export const entries = <T>(record: Record<string, T>, changes: Record<string, Change<T>>): Record<string, T> => {
  const copy = { ...record };
  Object.keys(changes).forEach((key) => {
    if (!(key in record)) throw new Error(`content/in: there is no "${key}" in the main English texts`);
    copy[key] = apply(record[key], changes[key]);
  });
  return copy;
};

/** Changes pages of a list, found by their slug. */
export const bySlug = <T extends { slug: string }>(list: T[], changes: Record<string, Change<T>>): T[] => {
  Object.keys(changes).forEach((slug) => {
    if (!list.some((x) => x.slug === slug)) throw new Error(`content/in: there is no page "${slug}" in the main English texts`);
  });
  return list.map((x) => (changes[x.slug] ? apply(x, changes[x.slug]) : x));
};
