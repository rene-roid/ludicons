import { type SVGProps } from 'react'

export interface SigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding up: three dots come in from the right one after another and join the total in the middle of the sign,
// which grows with each of them, stands for a beat and closes to nothing.
const css = `
.la-sigma .la-sigma__fx-a { opacity: 0; transform-box: view-box; transform-origin: 18.5px 12px; }
.la-sigma .la-sigma__fx-b { opacity: 0; transform-box: view-box; transform-origin: 18.5px 12px; }
.la-sigma .la-sigma__fx-c { opacity: 0; transform-box: view-box; transform-origin: 18.5px 12px; }
.la-sigma .la-sigma__fx-sum { opacity: 0; transform-box: view-box; transform-origin: 15.5px 12px; }
.la-sigma:hover .la-sigma__fx-a, .la-sigma.la-on .la-sigma__fx-a { animation: la-sigma-fx-a 1.05s both; }
.la-sigma:hover .la-sigma__fx-b, .la-sigma.la-on .la-sigma__fx-b { animation: la-sigma-fx-b 1.05s both; }
.la-sigma:hover .la-sigma__fx-c, .la-sigma.la-on .la-sigma__fx-c { animation: la-sigma-fx-c 1.05s both; }
.la-sigma:hover .la-sigma__fx-sum, .la-sigma.la-on .la-sigma__fx-sum { animation: la-sigma-fx-sum 1.05s both; }
@keyframes la-sigma-fx-a {
  0% { opacity: 0; transform: translate(4px, 0px); animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; transform: translate(4px, 0px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  9.52% { opacity: 1; transform: translate(3.4px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.52% { opacity: 1; transform: translate(-3px, 0px) scale(1); animation-timing-function: steps(1, end); }
  29.71%, 100% { opacity: 0; transform: translate(-3px, 0px) scale(1); }
}
@keyframes la-sigma-fx-b {
  0% { opacity: 0; transform: translate(4px, 0px); animation-timing-function: steps(1, end); }
  15.24% { opacity: 1; transform: translate(4px, 0px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  23.81% { opacity: 1; transform: translate(3.4px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.81% { opacity: 1; transform: translate(-3px, 0px) scale(1); animation-timing-function: steps(1, end); }
  44%, 100% { opacity: 0; transform: translate(-3px, 0px) scale(1); }
}
@keyframes la-sigma-fx-c {
  0% { opacity: 0; transform: translate(4px, 0px); animation-timing-function: steps(1, end); }
  29.52% { opacity: 1; transform: translate(4px, 0px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  38.1% { opacity: 1; transform: translate(3.4px, 0px) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.1% { opacity: 1; transform: translate(-3px, 0px) scale(1); animation-timing-function: steps(1, end); }
  58.29%, 100% { opacity: 0; transform: translate(-3px, 0px) scale(1); }
}
@keyframes la-sigma-fx-sum {
  0% { opacity: 0; transform: scale(.45); animation-timing-function: steps(1, end); }
  29.52% { opacity: 1; transform: scale(.45); animation-timing-function: steps(1, end); }
  41.9% { opacity: 1; transform: scale(.48); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  51.43% { opacity: 1; transform: scale(.75); animation-timing-function: steps(1, end); }
  56.19% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  65.71%, 74.29% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.24% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  95.71%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-sigma .la-sigma__fx-a, .la-sigma .la-sigma__fx-b, .la-sigma .la-sigma__fx-c, .la-sigma .la-sigma__fx-sum { animation: none !important; } }
`

export function SigmaIcon({ size = 24, animate, className, ...props }: SigmaIconProps) {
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
      className={`la-sigma${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />
      <circle className="la-sigma__fx-a" cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-sigma__fx-b" cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-sigma__fx-c" cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-sigma__fx-sum" cx="15.5" cy="12" r="3.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SigmaIcon
