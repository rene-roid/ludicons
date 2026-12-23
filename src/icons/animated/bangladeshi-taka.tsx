import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BangladeshiTakaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed by hand: the sign is wiped back to its first curl, a pen comes down and writes it again in one flowing
// line, down the stem and round into the tail, then strikes the bar across and lifts away.
const css = `
.la-bangladeshi-taka { overflow: visible; }
.la-bangladeshi-taka .la-bangladeshi-taka__fx-pen { opacity: 0; }
.la-bangladeshi-taka .la-bangladeshi-taka__fx-pen { transform-box: view-box; transform-origin: 0px 0px; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__stroke, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__stroke { animation: la-bangladeshi-taka-stroke 1150ms both; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__bar, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__bar { animation: la-bangladeshi-taka-bar 1150ms both; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__fx-pen, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__fx-pen { animation: la-bangladeshi-taka-fx-pen 1150ms both; }
@keyframes la-bangladeshi-taka-stroke {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.871; animation-timing-function: linear; }
  21.91% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.836; animation-timing-function: linear; }
  24.78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.797; animation-timing-function: linear; }
  27.65% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.753; animation-timing-function: linear; }
  30.43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.702; animation-timing-function: linear; }
  33.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.644; animation-timing-function: linear; }
  36.09% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.579; animation-timing-function: linear; }
  38.96% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.509; animation-timing-function: linear; }
  41.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.436; animation-timing-function: linear; }
  44.52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.363; animation-timing-function: linear; }
  47.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.292; animation-timing-function: linear; }
  50.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.227; animation-timing-function: linear; }
  53.04% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.169; animation-timing-function: linear; }
  55.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.119; animation-timing-function: linear; }
  58.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.075; animation-timing-function: linear; }
  61.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.036; animation-timing-function: linear; }
  64.35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bangladeshi-taka-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  10.43% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  70.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bangladeshi-taka-fx-pen {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; transform: translate(13px, 2.03px) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.39% { opacity: 1; transform: translate(10px, 5.03px); animation-timing-function: linear; }
  19.13% { opacity: 1; transform: translate(10px, 5.03px); animation-timing-function: linear; }
  21.91% { opacity: 1; transform: translate(10px, 6.3px); animation-timing-function: linear; }
  24.78% { opacity: 1; transform: translate(10px, 7.67px); animation-timing-function: linear; }
  27.65% { opacity: 1; transform: translate(10px, 9.22px); animation-timing-function: linear; }
  30.43% { opacity: 1; transform: translate(10px, 11.02px); animation-timing-function: linear; }
  33.22% { opacity: 1; transform: translate(10px, 13.07px); animation-timing-function: linear; }
  36.09% { opacity: 1; transform: translate(10px, 15.37px); animation-timing-function: linear; }
  38.96% { opacity: 1; transform: translate(10.09px, 17.85px); animation-timing-function: linear; }
  41.74% { opacity: 1; transform: translate(11.39px, 20.03px); animation-timing-function: linear; }
  44.52% { opacity: 1; transform: translate(13.74px, 20.99px); animation-timing-function: linear; }
  47.39% { opacity: 1; transform: translate(16.11px, 20.4px); animation-timing-function: linear; }
  50.26% { opacity: 1; transform: translate(17.62px, 18.71px); animation-timing-function: linear; }
  53.04% { opacity: 1; transform: translate(17.98px, 16.71px); animation-timing-function: linear; }
  55.83% { opacity: 1; transform: translate(17px, 15.27px); animation-timing-function: linear; }
  58.7% { opacity: 1; transform: translate(15.5px, 15.06px); animation-timing-function: linear; }
  61.57% { opacity: 1; transform: translate(14.39px, 15.81px); animation-timing-function: linear; }
  64.35% { opacity: 1; transform: translate(14px, 17px); animation-timing-function: linear; }
  65.22% { opacity: 1; transform: translate(14px, 17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.43% { opacity: 1; transform: translate(6px, 9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.13% { opacity: 1; transform: translate(18px, 9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.7% { opacity: 1; transform: translate(20.5px, 5.5px) scale(0.5); animation-timing-function: steps(1, end); }
  88.78% { opacity: 0; transform: translate(20.5px, 5.5px) scale(0.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(20.5px, 5.5px) scale(0.5); }
}
@media (prefers-reduced-motion: reduce) { .la-bangladeshi-taka .la-bangladeshi-taka__stroke, .la-bangladeshi-taka .la-bangladeshi-taka__bar, .la-bangladeshi-taka .la-bangladeshi-taka__fx-pen { animation: none !important; } }
`

export function BangladeshiTakaIcon({ size = 24, animate, className, ...props }: BangladeshiTakaIconProps) {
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
      className={`la-bangladeshi-taka${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bangladeshi-taka-clear-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-bangladeshi-taka__fx-pen" fill="#000" stroke="#000" strokeWidth={2} d="m1.3-1.3 1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" /></mask>
      </defs>
      <g mask={`url(#la-bangladeshi-taka-clear-${id})`}>
        <path className="la-bangladeshi-taka__stroke" pathLength={1} d="M6 5a2 2 0 0 1 4 0v12a4 4 0 0 0 8 0 2 2 0 0 0-4 0" />
        <path className="la-bangladeshi-taka__bar" pathLength={1} d="M6 9h12" />
      </g>
      {/* the pen; its tip sits on the end of the stroke, and the sign keeps clear of its barrel */}
      <path className="la-bangladeshi-taka__fx-pen" fill="currentColor" stroke="none" d="M0 0l1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
    </svg>
  )
}

export default BangladeshiTakaIcon
