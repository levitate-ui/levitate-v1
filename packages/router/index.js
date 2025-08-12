
import { createSignal } from "@levitate-ui/core";

export function createRouter() {
  const [path, setPath] = createSignal(getHashPath());
  function getHashPath() { return location.hash.replace(/^#/, '') || '/'; }
  const onHash = () => setPath(getHashPath());
  window.addEventListener('hashchange', onHash);
  return { path, navigate: (to) => { if (!to.startsWith('/')) to = '/' + to; location.hash = to; } };
}

export function Route({ when, children }) {
  const active = () => {
    const p = typeof when === 'string' ? when : when();
    const cur = location.hash.replace(/^#/, '') || '/';
    return cur === p || (p instanceof RegExp && p.test(cur));
  };
  return () => active() ? children : null;
}

export function Link({ to, children }) {
  return (props = {}) => {
    const a = document.createElement('a');
    a.href = '#' + to;
    a.onclick = (e) => { e.preventDefault(); location.hash = to; };
    a.appendChild(typeof children === 'function' ? document.createTextNode(children()) : (children || document.createTextNode(String(to))));
    return a;
  }
}
