
export function createRouter(): { path: () => string, navigate: (to: string) => void };
export function Route(props: { when: string | RegExp | (() => string), children: any }): any;
export function Link(props: { to: string, children?: any }): any;
