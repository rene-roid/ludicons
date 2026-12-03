import type { SVGProps } from 'react'

export interface AvocadoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Corked: the avocado is squeezed from the sides and the pit squishes, then squirts up and jams in the
// neck like a cork (squashing as it wedges). The avocado is shaken hard to free it, the pit pops loose,
// drops back into its hollow with a plop that squashes it, and the fruit jiggles to rest.
const css = `
.la-avocado .la-avocado__fruit { transform-box: view-box; transform-origin: 10px 14px; }
.la-avocado .la-avocado__body { transform-box: view-box; transform-origin: 10px 14px; }
.la-avocado .la-avocado__pit { transform-box: fill-box; transform-origin: center; }
.la-avocado:hover .la-avocado__fruit, .la-avocado.la-on .la-avocado__fruit { animation: la-avocado-shake 1.25s both; }
.la-avocado:hover .la-avocado__body, .la-avocado.la-on .la-avocado__body { animation: la-avocado-squeeze 1.25s both; }
.la-avocado:hover .la-avocado__pit, .la-avocado.la-on .la-avocado__pit { animation: la-avocado-cork 1.25s both; }
@keyframes la-avocado-squeeze {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: scale(.88, 1.04); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: scale(1.05, .96); animation-timing-function: ease-in-out; }
  33% { transform: scale(.98, 1.02); animation-timing-function: ease-in-out; }
  40%, 68% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { transform: scale(1.05, .94); animation-timing-function: ease-in-out; }
  81% { transform: scale(.97, 1.03); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-avocado-shake {
  0%, 36% { transform: none; animation-timing-function: ease-in-out; }
  41% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  46% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  51% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  56% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  61%, 100% { transform: none; }
}
@keyframes la-avocado-cork {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: scale(.78, 1.2); animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  26% { transform: translate(5.4px, -5.4px) scale(.86); animation-timing-function: ease-out; }
  31% { transform: translate(4.6px, -4.6px) scale(.93); animation-timing-function: ease-in-out; }
  36%, 51% { transform: translate(5px, -5px) scale(.9); animation-timing-function: ease-in-out; }
  56% { transform: translate(5.3px, -5.3px) scale(.9); animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  68% { transform: translate(-.2px, .5px) scale(1.18, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77% { transform: translateY(-.8px) scale(.94, 1.07); animation-timing-function: ease-in-out; }
  86% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-avocado .la-avocado__fruit, .la-avocado .la-avocado__body, .la-avocado .la-avocado__pit { animation: none !important; } }
`

export function AvocadoIcon({ size = 24, animate, className, ...props }: AvocadoIconProps) {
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
      className={`la-avocado${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-avocado__fruit">
        <path className="la-avocado__body" d="M13.465 3.464a5 5 0 0 1 7.07 0 5 5 0 0 1 0 7.072c-1.204 1.203-2.38 2.89-2.614 4.577A8 8 0 1 1 8.886 6.08c1.687-.235 3.375-1.41 4.579-2.615" />
        <circle className="la-avocado__pit" cx="10" cy="14" r="3" />
      </g>
    </svg>
  )
}

export default AvocadoIcon
