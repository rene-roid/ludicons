import { type SVGProps } from 'react'

export interface ComponentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Built from parts: the four diamonds draw apart, then slide in and lock together into one big solid diamond, a
// single component; it holds for a beat and comes apart into its four pieces again.
const css = `
.la-component .la-component__right { --x: 1; --y: 0; }
.la-component .la-component__left { --x: -1; --y: 0; }
.la-component .la-component__bottom { --x: 0; --y: 1; }
.la-component .la-component__top { --x: 0; --y: -1; }
.la-component:hover .la-component__piece, .la-component.la-on .la-component__piece { animation: la-component-join 0.9s both; }
@keyframes la-component-join {
  0% { fill: none; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.78% { fill: none; transform: translate(calc(var(--x) * 0.9px), calc(var(--y) * 0.9px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.56% { fill: currentColor; transform: translate(calc(var(--x) * -2.83px), calc(var(--y) * -2.83px)); animation-timing-function: steps(1, end); }
  58.89% { fill: currentColor; transform: translate(calc(var(--x) * -2.83px), calc(var(--y) * -2.83px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { fill: none; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-component .la-component__piece { animation: none !important; } }
`

export function ComponentIcon({ size = 24, animate, className, ...props }: ComponentIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-component${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-component__piece la-component__right" d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
      <path className="la-component__piece la-component__left" d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
      <path className="la-component__piece la-component__bottom" d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
      <path className="la-component__piece la-component__top" d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
    </svg>
  )
}

export default ComponentIcon
