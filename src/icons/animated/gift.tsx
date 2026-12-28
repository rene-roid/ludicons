import { type SVGProps } from 'react'

export interface GiftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened: the lid goes up with its bow still on, a heart rises out of the box, stays for a moment and sinks
// back in, and the lid comes down again and closes the ribbon.
const css = `
.la-gift { overflow: visible; }
.la-gift .la-gift__fx-tie { opacity: 0; }
.la-gift .la-gift__fx-heart { transform-box: view-box; transform-origin: 12px 11px; transform: scale(0); }
.la-gift:hover .la-gift__lid, .la-gift.la-on .la-gift__lid { animation: la-gift-lid 1.05s both; }
.la-gift:hover .la-gift__fx-tie, .la-gift.la-on .la-gift__fx-tie { animation: la-gift-fx-tie 1.05s both; }
.la-gift:hover .la-gift__ribbon, .la-gift.la-on .la-gift__ribbon { animation: la-gift-ribbon 1.05s both; }
.la-gift:hover .la-gift__fx-heart, .la-gift.la-on .la-gift__fx-heart { animation: la-gift-fx-heart 1.05s both; }
@keyframes la-gift-lid {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 64% { transform: translateY(-5.5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-gift-fx-tie {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-gift-ribbon {
  0%, 3% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 70% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.998; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  94%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-gift-fx-heart {
  0%, 14% { transform: translateY(5px) scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42%, 60% { transform: scale(.86); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  80%, 100% { transform: translateY(6px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-gift .la-gift__lid, .la-gift .la-gift__fx-tie, .la-gift .la-gift__ribbon, .la-gift .la-gift__fx-heart { animation: none !important; } }
`

export function GiftIcon({ size = 24, animate, className, ...props }: GiftIconProps) {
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
      className={`la-gift${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <path className="la-gift__ribbon" pathLength={1} d="M12 7v14" />
      <path className="la-gift__fx-heart" fill="currentColor" stroke="none" d="M12 14.8C9.4 12.6 7.8 11.1 7.8 9.2A2.3 2.3 0 0 1 12 7.9 2.3 2.3 0 0 1 16.2 9.2C16.2 11.1 14.6 12.6 12 14.8z" />
      <g className="la-gift__lid">
        <path className="la-gift__fx-tie" d="M12 7v4" />
        <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
        <rect x="3" y="7" width="18" height="4" rx="1" />
      </g>
    </svg>
  )
}

export default GiftIcon
