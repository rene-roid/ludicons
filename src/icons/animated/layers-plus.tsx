import type { SVGProps } from 'react'

export interface LayersPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sheets added: the lower sheets slip up into the top one while the plus is raised, the plus is punched down, and
// on its beat a second sheet and then a third drop out from under the first. The snaps skip the gaps where two
// edges would blot together.
const css = `
.la-layers-plus:hover .la-layers-plus__plus, .la-layers-plus.la-on .la-layers-plus__plus { animation: la-layers-plus-plus 1.2s both; }
.la-layers-plus:hover .la-layers-plus__middle, .la-layers-plus.la-on .la-layers-plus__middle { animation: la-layers-plus-middle 1.2s both; }
.la-layers-plus:hover .la-layers-plus__bottom, .la-layers-plus.la-on .la-layers-plus__bottom { animation: la-layers-plus-bottom 1.2s both; }
@keyframes la-layers-plus-plus {
  0%, 6% { transform: none; animation-timing-function: ease-in-out; }
  28%, 34% { transform: translate(.8px, -1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 49% { transform: translate(.8px, 2px); animation-timing-function: ease-in-out; }
  62%, 70% { transform: translate(.8px, 0); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-layers-plus-middle {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { transform: translate(0, -1.2px); animation-timing-function: steps(1, end); }
  12.1%, 44% { transform: translate(0, -5px); animation-timing-function: steps(1, end); }
  44.1% { transform: translate(0, -1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-layers-plus-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { transform: translate(0, -1.2px); animation-timing-function: steps(1, end); }
  12.1%, 44% { transform: translate(0, -10px); animation-timing-function: steps(1, end); }
  44.1% { transform: translate(0, -6.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 63% { transform: translate(0, -5px); animation-timing-function: steps(1, end); }
  63.1% { transform: translate(0, -1.6px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-plus .la-layers-plus__plus, .la-layers-plus .la-layers-plus__middle, .la-layers-plus .la-layers-plus__bottom { animation: none !important; } }
`

export function LayersPlusIcon({ size = 24, animate, className, ...props }: LayersPlusIconProps) {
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
      className={`la-layers-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.831z" />
      <path className="la-layers-plus__middle" d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178" />
      <path className="la-layers-plus__bottom" d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962" />
      <g className="la-layers-plus__plus">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
    </svg>
  )
}

export default LayersPlusIcon
