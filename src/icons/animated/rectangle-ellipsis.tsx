import type { SVGProps } from 'react'

export interface RectangleEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A password is typed again: a text cursor backspaces over the three dots from the right, blinks in the empty field, then
// steps along it, leaving a dot behind at every key press; after the last dot it is gone.
const css = `
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-caret { opacity: 0; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-caret, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-caret { animation: la-rectangle-ellipsis-type 1.2s steps(1, end) both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__l, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__l { animation: la-rectangle-ellipsis-dot-l 1.2s steps(1, end) both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__m, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__m { animation: la-rectangle-ellipsis-dot-m 1.2s steps(1, end) both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__r, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__r { animation: la-rectangle-ellipsis-dot-r 1.2s steps(1, end) both; }
@keyframes la-rectangle-ellipsis-type {
  0% { transform: translateX(10px); opacity: 0; }
  8% { transform: translateX(10px); opacity: 1; }
  17% { transform: translateX(5px); opacity: 1; }
  26% { transform: none; opacity: 1; }
  38% { transform: none; opacity: 0; }
  46% { transform: none; opacity: 1; }
  58% { transform: translateX(5px); opacity: 1; }
  70% { transform: translateX(10px); opacity: 1; }
  82%, 100% { transform: translateX(10px); opacity: 0; }
}
@keyframes la-rectangle-ellipsis-dot-l {
  0% { opacity: 1; }
  26% { opacity: 0; }
  58%, 100% { opacity: 1; }
}
@keyframes la-rectangle-ellipsis-dot-m {
  0% { opacity: 1; }
  17% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-rectangle-ellipsis-dot-r {
  0% { opacity: 1; }
  8% { opacity: 0; }
  82%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-caret, .la-rectangle-ellipsis .la-rectangle-ellipsis__l, .la-rectangle-ellipsis .la-rectangle-ellipsis__m, .la-rectangle-ellipsis .la-rectangle-ellipsis__r { animation: none !important; } }
`

export function RectangleEllipsisIcon({ size = 24, animate, className, ...props }: RectangleEllipsisIconProps) {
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
      className={`la-rectangle-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <path className="la-rectangle-ellipsis__m" d="M12 12h.01" />
      <path className="la-rectangle-ellipsis__r" d="M17 12h.01" />
      <path className="la-rectangle-ellipsis__l" d="M7 12h.01" />
      <path className="la-rectangle-ellipsis__fx-caret" d="M7 9.5v5" />
    </svg>
  )
}

export default RectangleEllipsisIcon
