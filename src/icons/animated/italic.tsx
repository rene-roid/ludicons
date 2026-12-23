import type { SVGProps } from 'react'

export interface ItalicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The letter really leans: its foot planted, it straightens up and stands there as an upright I, rocks back to
// wind up, then throws itself forward into its slant.
const css = `
.la-italic__letter { transform-box: view-box; transform-origin: 9px 20px; }
.la-italic:hover .la-italic__letter, .la-italic.la-on .la-italic__letter { animation: la-italic-lean 1s both; }
@keyframes la-italic-lean {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 44% { transform: skewX(20.556deg); animation-timing-function: ease-in-out; }
  54% { transform: skewX(27deg); animation-timing-function: cubic-bezier(.55, 0, .15, 1); }
  87%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-italic .la-italic__letter { animation: none !important; } }
`

export function ItalicIcon({ size = 24, animate, className, ...props }: ItalicIconProps) {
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
      className={`la-italic${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-italic__letter">
        <line x1="19" x2="10" y1="4" y2="4" />
        <line x1="14" x2="5" y1="20" y2="20" />
        <line x1="15" x2="9" y1="4" y2="20" />
      </g>
    </svg>
  )
}

export default ItalicIcon
