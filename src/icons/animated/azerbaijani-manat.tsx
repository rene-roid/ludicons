import { useId, type SVGProps } from 'react'

export interface AzerbaijaniManatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand: the sign is wiped away, a pen comes down and draws the arch in one line, up, over and down again, then the
// stem straight down through the middle, and lifts away.
const css = `
.la-azerbaijani-manat { overflow: visible; }
.la-azerbaijani-manat .la-azerbaijani-manat__fx-pen { opacity: 0; transform-box: view-box; transform-origin: 0px 0px;; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__arch, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__arch { animation: la-azerbaijani-manat-arch 1.15s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__stem, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__stem { animation: la-azerbaijani-manat-stem 1.15s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-pen, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-pen { animation: la-azerbaijani-manat-pen 1.15s both; }
@keyframes la-azerbaijani-manat-arch {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: linear; }
  19.69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; animation-timing-function: linear; }
  22.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.928; animation-timing-function: linear; }
  25.06% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.874; animation-timing-function: linear; }
  27.75% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.811; animation-timing-function: linear; }
  30.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.74; animation-timing-function: linear; }
  33.12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.663; animation-timing-function: linear; }
  35.81% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.582; animation-timing-function: linear; }
  38.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.5; animation-timing-function: linear; }
  41.19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.418; animation-timing-function: linear; }
  43.88% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.337; animation-timing-function: linear; }
  46.56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.26; animation-timing-function: linear; }
  49.25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.189; animation-timing-function: linear; }
  51.94% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.126; animation-timing-function: linear; }
  54.62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.072; animation-timing-function: linear; }
  57.31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.029; animation-timing-function: linear; }
  60%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-azerbaijani-manat-stem {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  81%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-azerbaijani-manat-pen {
  0% { opacity: 0; transform: translate(9.5px, 15px) scale(.5); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(9.5px, 15px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 17% { opacity: 1; transform: translate(6px, 20px); animation-timing-function: linear; }
  19.69% { opacity: 1; transform: translate(6px, 18.61px); animation-timing-function: linear; }
  22.38% { opacity: 1; transform: translate(6px, 17.5px); animation-timing-function: linear; }
  25.06% { opacity: 1; transform: translate(6px, 15.62px); animation-timing-function: linear; }
  27.75% { opacity: 1; transform: translate(6px, 13.41px); animation-timing-function: linear; }
  30.44% { opacity: 1; transform: translate(6.09px, 10.94px); animation-timing-function: linear; }
  33.12% { opacity: 1; transform: translate(7.13px, 8.5px); animation-timing-function: linear; }
  35.81% { opacity: 1; transform: translate(9.23px, 6.68px); animation-timing-function: linear; }
  38.5% { opacity: 1; transform: translate(12px, 6px); animation-timing-function: linear; }
  41.19% { opacity: 1; transform: translate(14.77px, 6.68px); animation-timing-function: linear; }
  43.88% { opacity: 1; transform: translate(16.87px, 8.5px); animation-timing-function: linear; }
  46.56% { opacity: 1; transform: translate(17.91px, 10.94px); animation-timing-function: linear; }
  49.25% { opacity: 1; transform: translate(18px, 13.41px); animation-timing-function: linear; }
  51.94% { opacity: 1; transform: translate(18px, 15.62px); animation-timing-function: linear; }
  54.62% { opacity: 1; transform: translate(18px, 17.5px); animation-timing-function: linear; }
  57.31% { opacity: 1; transform: translate(18px, 18.98px); animation-timing-function: linear; }
  60% { opacity: 1; transform: translate(18px, 20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67% { opacity: 1; transform: translate(12px, 4px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  81% { opacity: 1; transform: translate(12px, 20px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { opacity: 1; transform: translate(15.5px, 15px) scale(.2); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translate(15.5px, 15px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-azerbaijani-manat .la-azerbaijani-manat__arch, .la-azerbaijani-manat .la-azerbaijani-manat__stem, .la-azerbaijani-manat .la-azerbaijani-manat__fx-pen { animation: none !important; } }
`

export function AzerbaijaniManatIcon({ size = 24, animate, className, ...props }: AzerbaijaniManatIconProps) {
  const id = `la-azerbaijani-manat-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-azerbaijani-manat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`${id}-clear`}>
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-azerbaijani-manat__fx-pen" fill="#000" stroke="#000" d="m1.3-1.3 1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-azerbaijani-manat__stem" pathLength={1} d="M12 4v16" />
        <path className="la-azerbaijani-manat__arch" pathLength={1} d="M18 20v-8a6 6 0 0 0-12 0v8" />
      </g>
      {/* the pen; its tip sits on the end of the stroke, and the sign keeps clear of its barrel */}
      <path className="la-azerbaijani-manat__fx-pen" fill="currentColor" stroke="none" d="M0 0l1-3.2 4.4-4.4 2.2 2.2-4.4 4.4z" />
    </svg>
  )
}

export default AzerbaijaniManatIcon
