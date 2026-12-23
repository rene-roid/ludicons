import type { SVGProps } from 'react'

export interface HandHelpingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A helping hand: it dips down low, palm open, then heaves up strongly as if giving someone a leg up, holds them
// there, and lowers gently back.
const css = `
.la-hand-helping .la-hand-helping__hand { transform-box: view-box; transform-origin: 5px 16px; }
.la-hand-helping:hover .la-hand-helping__hand, .la-hand-helping.la-on .la-hand-helping__hand { animation: la-hand-helping-hoist 1.05s both; }
@keyframes la-hand-helping-hoist {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translate(-1px, 3px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 58% { transform: translate(1px, -3.6px) rotate(-9deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-helping .la-hand-helping__hand { animation: none !important; } }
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
    </svg>
  )
}

export default HandHelpingIcon
