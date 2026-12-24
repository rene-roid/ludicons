import { type SVGProps } from 'react'

export interface GrapeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ripening: colour runs down the bunch from the stem, each row of grapes filling up dark from the inside and clearing
// again as the next one takes over, down to the last grape at the tip.
const css = `
.la-grape .la-grape__fx-row-1, .la-grape .la-grape__fx-row-2, .la-grape .la-grape__fx-row-3, .la-grape .la-grape__fx-row-4 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-grape:hover .la-grape__fx-row-1, .la-grape.la-on .la-grape__fx-row-1 { animation: la-grape-row-1 1.04s both; }
.la-grape:hover .la-grape__fx-row-2, .la-grape.la-on .la-grape__fx-row-2 { animation: la-grape-row-2 1.04s both; }
.la-grape:hover .la-grape__fx-row-3, .la-grape.la-on .la-grape__fx-row-3 { animation: la-grape-row-3 1.04s both; }
.la-grape:hover .la-grape__fx-row-4, .la-grape.la-on .la-grape__fx-row-4 { animation: la-grape-row-4 1.04s both; }
@keyframes la-grape-row-1 {
  0%, 5.77% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.12%, 29.81% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.96%, 100% { transform: scale(0); }
}
@keyframes la-grape-row-2 {
  0%, 20.19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.54%, 44.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.38%, 100% { transform: scale(0); }
}
@keyframes la-grape-row-3 {
  0%, 34.62% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.96%, 58.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.81%, 100% { transform: scale(0); }
}
@keyframes la-grape-row-4 {
  0%, 49.04% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.38%, 73.08% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.23%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-grape .la-grape__fx-row-1, .la-grape .la-grape__fx-row-2, .la-grape .la-grape__fx-row-3, .la-grape .la-grape__fx-row-4 { animation: none !important; } }
`

export function GrapeIcon({ size = 24, animate, className, ...props }: GrapeIconProps) {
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
      className={`la-grape${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 5V2l-5.89 5.89" />
      <circle cx="16.6" cy="15.89" r="3" />
      <circle cx="8.11" cy="7.4" r="3" />
      <circle cx="12.35" cy="11.65" r="3" />
      <circle cx="13.91" cy="5.85" r="3" />
      <circle cx="18.15" cy="10.09" r="3" />
      <circle cx="6.56" cy="13.2" r="3" />
      <circle cx="10.8" cy="17.44" r="3" />
      <circle cx="5" cy="19" r="3" />
      <circle className="la-grape__fx-row-1" cx="18.15" cy="10.09" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-1" cx="13.91" cy="5.85" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-2" cx="16.6" cy="15.89" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-2" cx="12.35" cy="11.65" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-2" cx="8.11" cy="7.4" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-3" cx="10.8" cy="17.44" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-3" cx="6.56" cy="13.2" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-grape__fx-row-4" cx="5" cy="19" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default GrapeIcon
