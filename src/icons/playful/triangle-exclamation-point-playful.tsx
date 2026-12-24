import { useId } from 'react'
import type { SVGProps } from 'react'

export interface TriangleExclamationPointPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// High voltage: the exclamation mark is struck by a surge: it turns into a lightning bolt and the whole sign flashes on and
// off with it, before the bolt burns out and the mark drops back into the sign.
const css = `
.la-triangle-exclamation-point-playful .la-triangle-exclamation-point-playful__fx-bolt, .la-triangle-exclamation-point-playful .la-triangle-exclamation-point-playful__fx-sign { opacity: 0; }
.la-triangle-exclamation-point-playful:hover .la-triangle-exclamation-point-playful__mark, .la-triangle-exclamation-point-playful.la-on .la-triangle-exclamation-point-playful__mark { animation: la-triangle-exclamation-point-playful-jump 1.15s both, la-triangle-exclamation-point-playful-gone 1.15s both; }
.la-triangle-exclamation-point-playful:hover .la-triangle-exclamation-point-playful__fx-bolt, .la-triangle-exclamation-point-playful.la-on .la-triangle-exclamation-point-playful__fx-bolt { animation: la-triangle-exclamation-point-playful-bolt 1.15s both; }
.la-triangle-exclamation-point-playful:hover .la-triangle-exclamation-point-playful__fx-sign, .la-triangle-exclamation-point-playful.la-on .la-triangle-exclamation-point-playful__fx-sign { animation: la-triangle-exclamation-point-playful-flash 1.15s both; }
@keyframes la-triangle-exclamation-point-playful-jump {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  10% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { transform: translate(0px, 0.6px); animation-timing-function: steps(1, end); }
  72% { transform: translate(0px, -2.2px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-triangle-exclamation-point-playful-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-triangle-exclamation-point-playful-bolt {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; animation-timing-function: steps(1, end); }
  31% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  72% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-triangle-exclamation-point-playful-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  24% { opacity: 0; animation-timing-function: steps(1, end); }
  31% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle-exclamation-point-playful .la-triangle-exclamation-point-playful__mark, .la-triangle-exclamation-point-playful .la-triangle-exclamation-point-playful__fx-bolt, .la-triangle-exclamation-point-playful .la-triangle-exclamation-point-playful__fx-sign { animation: none !important; } }
`

export function TriangleExclamationPointPlayfulIcon({ size = 24, animate, className, ...props }: TriangleExclamationPointPlayfulIconProps) {
  const id = `la-triangle-exclamation-point-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-triangle-exclamation-point-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bolt`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M12.9 7.6 8.6 14.1h2.9L10.7 18.9 15.4 12h-3z" fill="#000" stroke="#000" strokeWidth={0.8} />
        </mask>
      </defs>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <g className="la-triangle-exclamation-point-playful__mark">
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </g>
      <path className="la-triangle-exclamation-point-playful__fx-sign" d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" fill="currentColor" mask={`url(#${id}-bolt)`} />
      <path className="la-triangle-exclamation-point-playful__fx-bolt" d="M12.9 7.6 8.6 14.1h2.9L10.7 18.9 15.4 12h-3z" fill="currentColor" strokeWidth={0.8} />
    </svg>
  )
}

export default TriangleExclamationPointPlayfulIcon
