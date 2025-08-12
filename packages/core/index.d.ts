
export type Cleanup = () => void;
export function createSignal<T>(initial: T): [() => T, (v: T | ((p: T) => T)) => void];
export function effect(fn: () => void): Cleanup;
export function computed<T>(fn: () => T): () => T;
export function batch<T>(fn: () => T): T;
