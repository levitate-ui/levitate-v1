
export function createResource<T, P>(source: P | (() => P), fetcher: (p: P) => Promise<T>): {
  data: () => T | undefined;
  loading: () => boolean;
  error: () => any;
  refetch: (p: P) => Promise<void>;
};
