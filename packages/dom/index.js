
import { effect, batch } from "@levitate-ui/core";

export function Fragment(props = {}){
  const frag = document.createDocumentFragment();
  mountChildren(frag, props.children ?? []);
  return frag;
}

export function h(type, props, ...rawChildren){
  props = props || {};
  const children = rawChildren.flat(Infinity);
  if (typeof type === 'function'){
    if (type === Fragment) return Fragment({ children });
    return type({ ...props, children });
  }
  const el = document.createElement(type);
  setProps(el, props);
  mountChildren(el, children);
  return el;
}

function setProps(el, props){
  for (const k in props){
    if (k === 'children') continue;
    const v = props[k];
    if (k === 'style' && v && typeof v === 'object'){
      for (const sk in v) setStyle(el, sk, v[sk]);
      continue;
    }
    if (k.startsWith('on') && k[2] && k[2] === k[2].toUpperCase()){
      const evt = k.slice(2).toLowerCase();
      el.addEventListener(evt, v);
      continue;
    }
    setPropReactive(el, k, v);
  }
}

function setStyle(el, key, value){ el.style[key] = value ?? ''; }

function setPropReactive(el, key, value){
  if (typeof value === 'function'){ effect(() => setDOMProp(el, key, value())); }
  else { setDOMProp(el, key, value); }
}

function setDOMProp(el, key, value){
  if (key in el){ try { el[key] = value; } catch {} }
  else { if (value == null || value === false) el.removeAttribute(key); else el.setAttribute(key, String(value)); }
}

function normalize(child){
  if (child == null || child === false) return null;
  if (child instanceof Node) return child;
  if (typeof child === 'function'){
    const t = document.createTextNode('');
    effect(() => { t.nodeValue = toText(child()); });
    return t;
  }
  if (Array.isArray(child)){
    const frag = document.createDocumentFragment();
    mountChildren(frag, child);
    return frag;
  }
  return document.createTextNode(toText(child));
}

function toText(v){
  if (v == null || v === false) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : '';
  if (v instanceof Node) return v.textContent || '';
  return String(v);
}

function mountChildren(parent, kids){
  for (const k of kids){
    const n = normalize(k);
    if (n) parent.appendChild(n);
  }
}

export function mount(component, el){
  const root = component({});
  el.innerHTML = '';
  el.appendChild(root);
}

export function For(props){
  const frag = document.createDocumentFragment();
  let nodes = [];
  effect(() => {
    const arr = typeof props.each === 'function' ? props.each() : props.each;
    const nextNodes = [];
    const newFrag = document.createDocumentFragment();
    arr.forEach((item, idx) => {
      const childContent = props.children(item, () => idx);
      const n = normalize(childContent);
      if (n){ newFrag.appendChild(n); nextNodes.push(n); }
    });
    batch(() => {
      nodes.forEach(n => n.parentNode && n.parentNode.removeChild(n));
      frag.appendChild(newFrag);
      nodes = nextNodes;
    });
  });
  return frag;
}
