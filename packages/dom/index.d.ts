
export type Child = Node | string | number | boolean | null | undefined | (() => any);
export function Fragment(props?: { children?: any[] }): Node;
export function h(type: any, props?: Record<string, any>, ...children: any[]): Node;
export function mount(component: (props?: any) => Node, el: Element): void;
export function For<T>(props: { each: T[] | (() => T[]), children: (item: T, i: () => number) => Child }): Node;
