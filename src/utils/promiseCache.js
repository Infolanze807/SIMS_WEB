// Keeps one promise per key so React's use() sees the same promise on every
// render. That lets prerender wait for the data and hydration reuse it.
export const cachedLoader = (load) => {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) cache.set(key, Promise.resolve(load(key)).catch(() => null));
    return cache.get(key);
  };
};
