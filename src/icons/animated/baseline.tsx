import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BaselineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Text colour: the A soaks up the ink of the line under it: the line draws together and is gone, and the letter
// fills from its feet to its tip until it stands there big and bold; then the ink runs down out of it and spreads
// back into the line.
const css = `
.la-baseline .la-baseline__fx-ink { opacity: 0; }
.la-baseline .la-baseline__bar { transform-box: view-box; transform-origin: 12px 20px; }
.la-baseline:hover .la-baseline__bar, .la-baseline.la-on .la-baseline__bar { animation: la-baseline-bar 1150ms both; }
.la-baseline:hover .la-baseline__fx-ink, .la-baseline.la-on .la-baseline__fx-ink { animation: la-baseline-fx-ink 1150ms both; }
@keyframes la-baseline-bar {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.13% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  20% { opacity: 0; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  67.83% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.09% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-baseline-fx-ink {
  0% { opacity: 1; transform: translate(0, 14.5px); animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; transform: translate(0, 14.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  55.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.52% { opacity: 1; transform: translate(0, 14.5px); animation-timing-function: steps(1, end); }
  76.61% { opacity: 0; transform: translate(0, 14.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 14.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-baseline .la-baseline__bar, .la-baseline .la-baseline__fx-ink { animation: none !important; } }
`

export function BaselineIcon({ size = 24, animate, className, ...props }: BaselineIconProps) {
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
      className={`la-baseline${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-baseline-letter-${id}`}><path clipRule="evenodd" d="M12 4 5.2 17H9l1.4-3.2h3.2L15 17h3.8zM12 8.8l1.1 2.2h-2.2z" /></clipPath>
      </defs>
      <path className="la-baseline__bar" d="M4 20h16" />
      <path d="m6 16 6-12 6 12" />
      <path d="M8 12h8" />
      {/* the ink that makes the letter bold */}
      <g clipPath={`url(#la-baseline-letter-${id})`}><rect className="la-baseline__fx-ink" fill="currentColor" stroke="none" x="2" y="3" width="20" height="14.5" /></g>
    </svg>
  )
}

export default BaselineIcon
