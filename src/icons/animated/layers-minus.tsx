import type { SVGProps } from 'react'

export interface LayersMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sheets taken away: the minus draws back and jabs at the stack, the bottom and then the middle sheet are snapped
// up into the top one until a single sheet is left, and after a beat they drop back out. The snaps skip the gaps
// where two edges would blot together.
const css = `
.la-layers-minus:hover .la-layers-minus__minus, .la-layers-minus.la-on .la-layers-minus__minus { animation: la-layers-minus-minus 1.2s both; }
.la-layers-minus:hover .la-layers-minus__middle, .la-layers-minus.la-on .la-layers-minus__middle { animation: la-layers-minus-middle 1.2s both; }
.la-layers-minus:hover .la-layers-minus__bottom, .la-layers-minus.la-on .la-layers-minus__bottom { animation: la-layers-minus-bottom 1.2s both; }
@keyframes la-layers-minus-minus {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translate(.9px, 0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { transform: translate(-1.6px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 72% { transform: translate(.9px, 0); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-layers-minus-middle {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translate(0, -1.2px); animation-timing-function: steps(1, end); }
  40.1%, 58% { transform: translate(0, -5px); animation-timing-function: steps(1, end); }
  58.1% { transform: translate(0, -1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-layers-minus-bottom {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translate(0, -1.2px); animation-timing-function: steps(1, end); }
  28.1%, 34% { transform: translate(0, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translate(0, -6.2px); animation-timing-function: steps(1, end); }
  40.1%, 58% { transform: translate(0, -10px); animation-timing-function: steps(1, end); }
  58.1% { transform: translate(0, -6.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 74% { transform: translate(0, -5px); animation-timing-function: steps(1, end); }
  74.1% { transform: translate(0, -1.6px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-minus .la-layers-minus__minus, .la-layers-minus .la-layers-minus__middle, .la-layers-minus .la-layers-minus__bottom { animation: none !important; } }
`

export function LayersMinusIcon({ size = 24, animate, className, ...props }: LayersMinusIconProps) {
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
      className={`la-layers-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.832z" />
      <g className="la-layers-minus__middle">
        <path d="M2.003 11.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18" />
        <path d="M22.018 12.004a1 1 0 0 1-.598.916l-.177.08" />
      </g>
      <path className="la-layers-minus__bottom" d="M2.003 16.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l2.11-.96" />
      <path className="la-layers-minus__minus" d="M16 17h6" />
    </svg>
  )
}

export default LayersMinusIcon
