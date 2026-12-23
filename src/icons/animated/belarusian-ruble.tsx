import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BelarusianRubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed by hand: the letter is wiped back to its top stroke, a pen comes down and writes it again in one line, down
// the stem, along the bottom and round the bowl, then strikes the bar across and lifts away.
const css = `
.la-belarusian-ruble { overflow: visible; }
.la-belarusian-ruble .la-belarusian-ruble__fx-pen { opacity: 0; }
.la-belarusian-ruble .la-belarusian-ruble__fx-pen { transform-box: view-box; transform-origin: 0px 0px; }
.la-belarusian-ruble:hover .la-belarusian-ruble__stroke, .la-belarusian-ruble.la-on .la-belarusian-ruble__stroke { animation: la-belarusian-ruble-stroke 1150ms both; }
.la-belarusian-ruble:hover .la-belarusian-ruble__bar, .la-belarusian-ruble.la-on .la-belarusian-ruble__bar { animation: la-belarusian-ruble-bar 1150ms both; }
.la-belarusian-ruble:hover .la-belarusian-ruble__fx-pen, .la-belarusian-ruble.la-on .la-belarusian-ruble__fx-pen { animation: la-belarusian-ruble-fx-pen 1150ms both; }
@keyframes la-belarusian-ruble-stroke {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.913; animation-timing-function: linear; }
  21.91% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.876; animation-timing-function: linear; }
  24.78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.835; animation-timing-function: linear; }
  27.65% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.789; animation-timing-function: linear; }
  30.43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.736; animation-timing-function: linear; }
  33.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.675; animation-timing-function: linear; }
  36.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.607; animation-timing-function: linear; }
  38.96% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.533; animation-timing-function: linear; }
  41.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.457; animation-timing-function: linear; }
  44.52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.38; animation-timing-function: linear; }
  47.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.307; animation-timing-function: linear; }
  50.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.238; animation-timing-function: linear; }
  53.04% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.177; animation-timing-function: linear; }
  55.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.124; animation-timing-function: linear; }
  58.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.078; animation-timing-function: linear; }
  61.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.038; animation-timing-function: linear; }
  64.35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-belarusian-ruble-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  10.43% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  70.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-belarusian-ruble-fx-pen {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; transform: translate(10.02px, 7px) rotate(90deg) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.39% { opacity: 1; transform: translate(7.02px, 4px) rotate(90deg); animation-timing-function: linear; }
  19.13% { opacity: 1; transform: translate(7.02px, 4px) rotate(90deg); animation-timing-function: linear; }
  21.91% { opacity: 1; transform: translate(6px, 5.34px) rotate(87.6deg); animation-timing-function: linear; }
  24.78% { opacity: 1; transform: translate(6px, 7.41px) rotate(71.8deg); animation-timing-function: linear; }
  27.65% { opacity: 1; transform: translate(6px, 9.77px) rotate(53.9deg); animation-timing-function: linear; }
  30.43% { opacity: 1; transform: translate(6px, 12.49px) rotate(33.1deg); animation-timing-function: linear; }
  33.22% { opacity: 1; transform: translate(6px, 15.61px) rotate(9.4deg); animation-timing-function: linear; }
  36.09% { opacity: 1; transform: translate(6px, 19.09px); animation-timing-function: linear; }
  38.96% { opacity: 1; transform: translate(9.29px, 20px); animation-timing-function: linear; }
  41.74% { opacity: 1; transform: translate(13.2px, 20px); animation-timing-function: linear; }
  44.52% { opacity: 1; transform: translate(17.02px, 19.45px); animation-timing-function: linear; }
  47.39% { opacity: 1; transform: translate(18.98px, 16.4px); animation-timing-function: linear; }
  50.26% { opacity: 1; transform: translate(17.87px, 13.21px); animation-timing-function: linear; }
  53.04% { opacity: 1; transform: translate(15.08px, 12px); animation-timing-function: linear; }
  55.83% { opacity: 1; transform: translate(12.36px, 12px); animation-timing-function: linear; }
  58.7% { opacity: 1; transform: translate(10px, 12px); animation-timing-function: linear; }
  61.57% { opacity: 1; transform: translate(7.92px, 12px); animation-timing-function: linear; }
  64.35% { opacity: 1; transform: translate(6px, 12px); animation-timing-function: linear; }
  65.22% { opacity: 1; transform: translate(6px, 12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.43% { opacity: 1; transform: translate(3px, 16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.13% { opacity: 1; transform: translate(13px, 16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.7% { opacity: 1; transform: translate(15.5px, 12.5px) scale(0.5); animation-timing-function: steps(1, end); }
  88.78% { opacity: 0; transform: translate(15.5px, 12.5px) scale(0.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(15.5px, 12.5px) scale(0.5); }
}
@media (prefers-reduced-motion: reduce) { .la-belarusian-ruble .la-belarusian-ruble__stroke, .la-belarusian-ruble .la-belarusian-ruble__bar, .la-belarusian-ruble .la-belarusian-ruble__fx-pen { animation: none !important; } }
`

export function BelarusianRubleIcon({ size = 24, animate, className, ...props }: BelarusianRubleIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-belarusian-ruble${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-belarusian-ruble-clear-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-belarusian-ruble__fx-pen" fill="#000" stroke="#000" strokeWidth={2} d="m1.3-1.3 1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" /></mask>
      </defs>
      <g mask={`url(#la-belarusian-ruble-clear-${id})`}>
        <path className="la-belarusian-ruble__stroke" pathLength={1} d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7" />
        <path className="la-belarusian-ruble__bar" pathLength={1} d="M3 16h10" />
      </g>
      {/* the pen; its tip sits on the end of the stroke, and the sign keeps clear of its barrel */}
      <path className="la-belarusian-ruble__fx-pen" fill="currentColor" stroke="none" d="M0 0l1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
    </svg>
  )
}

export default BelarusianRubleIcon
