import { type SVGProps } from 'react'

export interface HandHelpingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A helping hand: the open hand dips and reaches up, and a plus, the sign for help, opens above the palm; it is held
// out for a beat and goes back into the hand as it settles.
const css = `
.la-hand-helping .la-hand-helping__fx-help { transform-box: view-box; transform-origin: 15.5px 4.2px; transform: scale(0); }
.la-hand-helping:hover .la-hand-helping__hand, .la-hand-helping.la-on .la-hand-helping__hand { animation: la-hand-helping-hand 1s both; }
.la-hand-helping:hover .la-hand-helping__fx-help, .la-hand-helping.la-on .la-hand-helping__fx-help { animation: la-hand-helping-help 1s both; }
@keyframes la-hand-helping-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 24% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 68% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-hand-helping-help {
  0%, 23% { transform: translateY(5px) scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: translateY(4px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-hand-helping .la-hand-helping__hand, .la-hand-helping .la-hand-helping__fx-help { animation: none !important; } }
`

export function HandHelpingIcon({ size = 24, animate, className, ...props }: HandHelpingIconProps) {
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
      className={`la-hand-helping${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-helping__hand">
        <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
        <path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
        <path d="m2 13 6 6" />
      </g>
      <path className="la-hand-helping__fx-help" d="M15.5 1.7v5M13 4.2h5" />
    </svg>
  )
}

export default HandHelpingIcon
