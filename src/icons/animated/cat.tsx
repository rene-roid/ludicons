import { type SVGProps } from 'react'

export interface CatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something has its attention: the ears prick up and the eyes open wide and dark, then it relaxes, lays its ears back
// and gives a slow blink.
const css = `
.la-cat .la-cat__fx-head, .la-cat .la-cat__fx-ear-l, .la-cat .la-cat__fx-ear-r { opacity: 0; }
.la-cat .la-cat__fx-ear-l { transform-box: view-box; transform-origin: 7px 7.6px; }
.la-cat .la-cat__fx-ear-r { transform-box: view-box; transform-origin: 17px 7.6px; }
.la-cat .la-cat__eye-l, .la-cat .la-cat__eye-r { transform-box: view-box; transform-origin: 12px 14.3px; }
.la-cat:hover .la-cat__whole, .la-cat.la-on .la-cat__whole { animation: la-cat-whole 1.02s both; }
.la-cat:hover .la-cat__fx-head, .la-cat.la-on .la-cat__fx-head { animation: la-cat-fx-head 1.02s both; }
.la-cat:hover .la-cat__fx-ear-l, .la-cat.la-on .la-cat__fx-ear-l { animation: la-cat-fx-ear-l 1.02s both; }
.la-cat:hover .la-cat__fx-ear-r, .la-cat.la-on .la-cat__fx-ear-r { animation: la-cat-fx-ear-r 1.02s both; }
.la-cat:hover .la-cat__eye-l, .la-cat.la-on .la-cat__eye-l, .la-cat:hover .la-cat__eye-r, .la-cat.la-on .la-cat__eye-r { animation: la-cat-eye-l 1.02s both; }
@keyframes la-cat-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.22%, 100% { opacity: 1; }
}
@keyframes la-cat-fx-head {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.22%, 100% { opacity: 0; }
}
@keyframes la-cat-fx-ear-l {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.61%, 47.06% { opacity: 1; transform: rotate(8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.75%, 70.59% { opacity: 1; transform: rotate(-6.4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.12% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.22%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cat-fx-ear-r {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.61%, 47.06% { opacity: 1; transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.75%, 70.59% { opacity: 1; transform: rotate(6.4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.12% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.22%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cat-eye-l {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.57%, 47.06% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.76%, 70.59% { transform: scaleY(.3); stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.12%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-cat .la-cat__whole, .la-cat .la-cat__fx-head, .la-cat .la-cat__fx-ear-l, .la-cat .la-cat__fx-ear-r, .la-cat .la-cat__eye-l, .la-cat .la-cat__eye-r { animation: none !important; } }
`

export function CatIcon({ size = 24, animate, className, ...props }: CatIconProps) {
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
      className={`la-cat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-cat__whole" d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5" />
      <path className="la-cat__fx-head" d="M20 10c.57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44M10 5.23A9 9 0 0 1 12 5c.67 0 1.35.09 2 .26" />
      <path className="la-cat__fx-ear-l" d="M4 10c0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23" />
      <path className="la-cat__fx-ear-r" d="M14 5.26c1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7" />
      <path className="la-cat__eye-l" d="M8 14v.5" />
      <path className="la-cat__eye-r" d="M16 14v.5" />
      <path d="M11.25 16.25h1.5L12 17z" />
    </svg>
  )
}

export default CatIcon
