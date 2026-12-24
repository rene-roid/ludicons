import { useId, type SVGProps } from 'react'

export interface FileMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Minus one: the minus draws in to make room and a 1 pops up beside it, "-1"; then the minus stabs out, knocks the 1 over, and it
// drops off the foot of the page. One less.
const css = `
.la-file-minus__fx-one { transform-box: view-box; transform-origin: 16px 18.5px; }
.la-file-minus__fx-one { opacity: 0; }
.la-file-minus:hover .la-file-minus__minus, .la-file-minus.la-on .la-file-minus__minus { animation: la-file-minus-minus 1.1s both; }
.la-file-minus:hover .la-file-minus__fx-one, .la-file-minus.la-on .la-file-minus__fx-one { animation: la-file-minus-one 1.1s both; }
@keyframes la-file-minus-minus {
  0% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20%, 42% { transform: translate(-2px, 0px); stroke-width: 2.8; stroke-dasharray: .6 2; animation-timing-function: ease-in-out; }
  50% { transform: translate(-2.6px, 0px); stroke-width: 2.8; stroke-dasharray: .45 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57%, 67% { transform: translate(-2px, 0px); stroke-width: 2.8; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2; stroke-dasharray: 1.05 2; }
}
@keyframes la-file-minus-one {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.35, .2, .8, .6); }
  72% { opacity: 1; transform: translate(0, 12px) rotate(16deg); animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; transform: translate(0, 12px) rotate(16deg); }
}
@media (prefers-reduced-motion: reduce) { .la-file-minus .la-file-minus__minus, .la-file-minus .la-file-minus__fx-one { animation: none !important; } }
`

export function FileMinusIcon({ size = 24, animate, className, ...props }: FileMinusIconProps) {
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
      className={`la-file-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-minus-page-${id}`}><path d="M5 3h14v18H5z" /></clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-minus-page-${id})`}>
        <path className="la-file-minus__fx-one" strokeWidth={2.8} d="M14 12.9 16 11.4v6.8" />
      </g>
      <path className="la-file-minus__minus" pathLength={1} d="M9 15h6" />
    </svg>
  )
}

export default FileMinusIcon
