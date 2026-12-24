import { type SVGProps } from 'react'

export interface RectangleEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed into a field: the dots are deleted from the right, a text cursor opens where the first one stood, steps
// along and leaves the dots behind it one after another, and closes into the last one.
const css = `
.la-rectangle-ellipsis .la-rectangle-ellipsis__one { transform-box: view-box; transform-origin: 7px 12px; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__two { transform-box: view-box; transform-origin: 12px 12px; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__three { transform-box: view-box; transform-origin: 17px 12px; }
.la-rectangle-ellipsis .la-rectangle-ellipsis__fx-caret { opacity: 0; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__three, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__three { animation: la-rectangle-ellipsis-three 0.9s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__two, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__two { animation: la-rectangle-ellipsis-two 0.9s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__one, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__one { animation: la-rectangle-ellipsis-one 0.9s both; }
.la-rectangle-ellipsis:hover .la-rectangle-ellipsis__fx-caret, .la-rectangle-ellipsis.la-on .la-rectangle-ellipsis__fx-caret { animation: la-rectangle-ellipsis-fx-caret 0.9s both; }
@keyframes la-rectangle-ellipsis-three {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12.22% { transform: scale(0); animation-timing-function: steps(1, end); }
  93.33%, 100% { transform: none; }
}
@keyframes la-rectangle-ellipsis-two {
  0%, 6.67% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  18.89% { transform: scale(0); animation-timing-function: steps(1, end); }
  55.56% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-rectangle-ellipsis-one {
  0%, 13.33% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  25.56% { transform: scale(0); animation-timing-function: steps(1, end); }
  40% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  51.11%, 100% { transform: none; }
}
@keyframes la-rectangle-ellipsis-fx-caret {
  0% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -.5; transform: none; animation-timing-function: steps(1, end); }
  25.56% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -.5; transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  34.44% { opacity: 1; stroke-dasharray: 1.02 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.89% { opacity: 1; stroke-dasharray: 1.02 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.78% { opacity: 1; stroke-dasharray: 1.02 2; stroke-dashoffset: 0; transform: translateX(5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.44% { opacity: 1; stroke-dasharray: 1.02 2; stroke-dashoffset: 0; transform: translateX(5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33% { opacity: 1; stroke-dasharray: 1.02 2; stroke-dashoffset: 0; transform: translateX(10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22% { opacity: 1; stroke-dasharray: 1.02 2; stroke-dashoffset: 0; transform: translateX(10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -.5; transform: translateX(10px); animation-timing-function: steps(1, end); }
  93.56%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -.5; transform: translateX(10px); }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-ellipsis .la-rectangle-ellipsis__three, .la-rectangle-ellipsis .la-rectangle-ellipsis__two, .la-rectangle-ellipsis .la-rectangle-ellipsis__one, .la-rectangle-ellipsis .la-rectangle-ellipsis__fx-caret { animation: none !important; } }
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
      <path className="la-rectangle-ellipsis__one" d="M7 12h.01" />
      <path className="la-rectangle-ellipsis__two" d="M12 12h.01" />
      <path className="la-rectangle-ellipsis__three" d="M17 12h.01" />
      <path className="la-rectangle-ellipsis__fx-caret" pathLength={1} d="M7 9.6v4.8" />
    </svg>
  )
}

export default RectangleEllipsisIcon
