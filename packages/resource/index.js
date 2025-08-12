
import { createSignal, effect } from "@levitate-ui/core";

export function createResource(source, fetcher){
  const [data, setData] = createSignal(undefined);
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal(null);

  async function run(param){
    setLoading(true); setError(null);
    try {
      const res = await fetcher(param);
      setData(res);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  effect(() => {
    const s = typeof source === 'function' ? source() : source;
    if (s !== undefined) run(s);
  });

  return { data, loading, error, refetch: run };
}
