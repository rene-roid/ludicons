import type { SVGProps } from 'react'

export interface AvocadoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed like a slippery seed: the avocado is pinched from the sides and the pit squishes, then it
// squirts up into the neck, clonks and rattles there, slides back down into its hollow and lands with a
// plop that squashes it and jiggles the whole fruit.
const css = `
.la-avocado .la-avocado__body { transform-box: view-box; transform-origin: 10px 14px; }
.la-avocado .la-avocado__pit { transform-box: fill-box; transform-origin: center; }
.la-avocado:hover .la-avocado__body, .la-avocado.la-on .la-avocado__body { animation: la-avocado-squeeze 1.1s both; }
.la-avocado:hover .la-avocado__pit, .la-avocado.la-on .la-avocado__pit { animation: la-avocado-squirt 1.1s both; }
@keyframes la-avocado-squeeze {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scale(.92, 1.04); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: scale(1.05, .96); animation-timing-function: ease-in-out; }
  36% { transform: scale(.98, 1.02); animation-timing-function: ease-in-out; }
  45%, 60% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { transform: scale(1.04, .95); animation-timing-function: ease-in-out; }
  74% { transform: scale(.98, 1.02); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-avocado-squirt {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scale(.84, 1.14); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translate(3.8px, -3.8px) scale(.92, 1.06); animation-timing-function: ease-out; }
  35% { transform: translate(3.1px, -3.1px); animation-timing-function: ease-in-out; }
  40% { transform: translate(3.6px, -3.6px); animation-timing-function: ease-in-out; }
  44% { transform: translate(3.3px, -3.3px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  62% { transform: translate(-.2px, .5px) scale(1.14, .84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { transform: translateY(-.7px) scale(.95, 1.06); animation-timing-function: ease-in-out; }
  82% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-avocado .la-avocado__body, .la-avocado .la-avocado__pit { animation: none !important; } }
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
      <path className="la-avocado__body" d="M13.465 3.464a5 5 0 0 1 7.07 0 5 5 0 0 1 0 7.072c-1.204 1.203-2.38 2.89-2.614 4.577A8 8 0 1 1 8.886 6.08c1.687-.235 3.375-1.41 4.579-2.615" />
      <circle className="la-avocado__pit" cx="10" cy="14" r="3" />
    </svg>
  )
}

export default AvocadoIcon
