import type { SVGProps } from 'react'

export interface EuroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Europe's circle of stars: the euro sign draws itself in and eight solid stars burst out of it into a ring, parading
// round it like the flag come to life; then they are gathered back in and the sign grows to its full size.
const css = `
.la-euro .la-euro__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-euro .la-euro__fx-stars { opacity: 0; }
.la-euro .la-euro__fx-stars-ring, .la-euro .la-euro__fx-stars-one { transform-box: view-box; transform-origin: 0px 0px; }
.la-euro:hover .la-euro__sign, .la-euro.la-on .la-euro__sign { animation: la-euro-sign 1.2s both; }
.la-euro:hover .la-euro__fx-stars, .la-euro.la-on .la-euro__fx-stars { animation: la-euro-fx-stars 1.2s steps(1, end) both; }
.la-euro:hover .la-euro__fx-stars-ring, .la-euro.la-on .la-euro__fx-stars-ring { animation: la-euro-fx-stars-ring 1.2s both; }
.la-euro:hover .la-euro__fx-stars-one, .la-euro.la-on .la-euro__fx-stars-one { animation: la-euro-fx-stars-one 1.2s both; }
@keyframes la-euro-sign {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(-.4px, 0) scale(.5); stroke-width: 3px; animation-timing-function: steps(1, end); }
  77.5% { transform: translate(-.4px, 0) scale(.5); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-euro-fx-stars {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  81.25%, 100% { opacity: 0; }
}
@keyframes la-euro-fx-stars-ring {
  0% { transform: rotate(-70deg) scale(.7); animation-timing-function: steps(1, end); }
  10.83% { transform: rotate(-70deg) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: rotate(-30deg); animation-timing-function: linear; }
  71.67% { transform: rotate(100deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5%, 100% { transform: rotate(135deg) scale(.7); }
}
@keyframes la-euro-fx-stars-one {
  0% { transform: rotate(70deg); animation-timing-function: steps(1, end); }
  10.83% { transform: rotate(70deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: rotate(30deg); animation-timing-function: linear; }
  71.67% { transform: rotate(-100deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.5%, 100% { transform: rotate(-135deg); }
}
@media (prefers-reduced-motion: reduce) { .la-euro .la-euro__sign, .la-euro .la-euro__fx-stars, .la-euro .la-euro__fx-stars-ring, .la-euro .la-euro__fx-stars-one { animation: none !important; } }
`

export function EuroIcon({ size = 24, animate, className, ...props }: EuroIconProps) {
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
      className={`la-euro${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-euro__sign">
        <path d="M4 10h12" />
        <path d="M4 14h9" />
        <path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" />
      </g>
      <g className="la-euro__fx-stars" fill="currentColor" stroke="none">
        <g transform="translate(12 12)">
          <g className="la-euro__fx-stars-ring">
            <g transform="translate(0.00 -8.80)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(6.22 -6.22)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(8.80 -0.00)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(6.22 6.22)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(0.00 8.80)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(-6.22 6.22)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(-8.80 0.00)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
            <g transform="translate(-6.22 -6.22)"><path className="la-euro__fx-stars-one" d="M0.00 -2.90 L0.79 -1.09 L2.76 -0.90 L1.28 0.42 L1.70 2.35 L0.00 1.35 L-1.70 2.35 L-1.28 0.42 L-2.76 -0.90 L-0.79 -1.09z" /></g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default EuroIcon
