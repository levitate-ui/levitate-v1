
export {}
declare global {
  namespace JSX {
    interface IntrinsicElements { [elemName: string]: any }
    interface Element extends Node {}
  }
}
