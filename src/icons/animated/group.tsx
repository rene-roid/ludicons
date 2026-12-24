import { type SVGProps } from 'react'

export interface GroupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grouped: the two shapes drift apart as the brackets let go, then come back together, the brackets close in around
// them and both turn solid as one; the brackets ease off and the shapes clear.
const css = `
.la-group .la-group__fx-ink-a, .la-group .la-group__fx-ink-b { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-group:hover .la-group__a, .la-group.la-on .la-group__a { animation: la-group-a 1s both; }
.la-group:hover .la-group__b, .la-group.la-on .la-group__b { animation: la-group-b 1s both; }
.la-group:hover .la-group__tl, .la-group.la-on .la-group__tl { animation: la-group-tl 1s both; }
.la-group:hover .la-group__tr, .la-group.la-on .la-group__tr { animation: la-group-tr 1s both; }
.la-group:hover .la-group__br, .la-group.la-on .la-group__br { animation: la-group-br 1s both; }
.la-group:hover .la-group__bl, .la-group.la-on .la-group__bl { animation: la-group-bl 1s both; }
.la-group:hover .la-group__fx-ink-a, .la-group.la-on .la-group__fx-ink-a, .la-group:hover .la-group__fx-ink-b, .la-group.la-on .la-group__fx-ink-b { animation: la-group-ink-a 1s both; }
@keyframes la-group-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 27% { transform: translate(-1.8px, -1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-group-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 27% { transform: translate(1.8px, 1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-group-tl {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 30% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 64% { transform: translate(1.4px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-group-tr {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 30% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 64% { transform: translate(-1.4px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-group-br {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 30% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 64% { transform: translate(-1.4px, -1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-group-bl {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 30% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 64% { transform: translate(1.4px, -1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-group-ink-a {
  0%, 41% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-group .la-group__a, .la-group .la-group__b, .la-group .la-group__tl, .la-group .la-group__tr, .la-group .la-group__br, .la-group .la-group__bl, .la-group .la-group__fx-ink-a, .la-group .la-group__fx-ink-b { animation: none !important; } }
`

export function GroupIcon({ size = 24, animate, className, ...props }: GroupIconProps) {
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
      className={`la-group${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-group__tl" d="M3 7V5c0-1.1.9-2 2-2h2" />
      <path className="la-group__tr" d="M17 3h2c1.1 0 2 .9 2 2v2" />
      <path className="la-group__br" d="M21 17v2c0 1.1-.9 2-2 2h-2" />
      <path className="la-group__bl" d="M7 21H5c-1.1 0-2-.9-2-2v-2" />
      <g className="la-group__a">
        <rect width="7" height="5" x="7" y="7" rx="1" />
        <rect className="la-group__fx-ink-a" width="5.6" height="3.6" x="7.7" y="7.7" fill="currentColor" stroke="none" />
      </g>
      <g className="la-group__b">
        <rect width="7" height="5" x="10" y="12" rx="1" />
        <rect className="la-group__fx-ink-b" width="5.6" height="3.6" x="10.7" y="12.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default GroupIcon
