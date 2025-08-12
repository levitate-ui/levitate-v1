
let CURRENT_EFFECT = null;
let BATCH_DEPTH = 0;
let PENDING = new Set();

export function batch(fn){
  BATCH_DEPTH++;
  try { return fn(); } finally {
    BATCH_DEPTH--;
    if (BATCH_DEPTH === 0) flush();
  }
}

function flush(){
  const effects = Array.from(PENDING);
  PENDING.clear();
  for (const e of effects) e.run();
}

class Signal {
  constructor(v){ this.value = v; this.subs = new Set(); }
}

class Effect {
  constructor(fn){ this.fn = fn; this.deps = new Set(); this.active = true; }
  run(){
    if (!this.active) return;
    for (const s of this.deps) s.subs.delete(this);
    this.deps.clear();
    const prev = CURRENT_EFFECT;
    CURRENT_EFFECT = this;
    try { this.fn(); } finally { CURRENT_EFFECT = prev; }
  }
  stop(){
    this.active = false;
    for (const s of this.deps) s.subs.delete(this);
    this.deps.clear();
  }
}

export function createSignal(initial){
  const s = new Signal(initial);
  const getter = () => {
    if (CURRENT_EFFECT){ s.subs.add(CURRENT_EFFECT); CURRENT_EFFECT.deps.add(s); }
    return s.value;
  };
  const setter = (v) => {
    const next = (typeof v === 'function') ? v(s.value) : v;
    if (Object.is(next, s.value)) return;
    s.value = next;
    for (const e of s.subs){ if (BATCH_DEPTH) PENDING.add(e); else e.run(); }
  };
  return [getter, setter];
}

export function effect(fn){
  const e = new Effect(fn);
  e.run();
  return () => e.stop();
}

export function computed(fn){
  const [val, setVal] = createSignal(undefined);
  effect(() => setVal(fn()));
  return val;
}
