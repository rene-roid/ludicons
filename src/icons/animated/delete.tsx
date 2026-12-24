import { type SVGProps } from 'react'

export interface DeleteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Backspace: the X makes way for three typed characters, which are rubbed out again one by one from the right, and the
// X is struck back in with two strokes.
const css = `
.la-delete .la-delete__fx-dot-1, .la-delete .la-delete__fx-dot-2, .la-delete .la-delete__fx-dot-3 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-delete:hover .la-delete__one, .la-delete.la-on .la-delete__one { animation: la-delete-one 1.05s both; }
.la-delete:hover .la-delete__two, .la-delete.la-on .la-delete__two { animation: la-delete-two 1.05s both; }
.la-delete:hover .la-delete__fx-dot-1, .la-delete.la-on .la-delete__fx-dot-1 { animation: la-delete-fx-dot-1 1.05s both; }
.la-delete:hover .la-delete__fx-dot-2, .la-delete.la-on .la-delete__fx-dot-2 { animation: la-delete-fx-dot-2 1.05s both; }
.la-delete:hover .la-delete__fx-dot-3, .la-delete.la-on .la-delete__fx-dot-3 { animation: la-delete-fx-dot-3 1.05s both; }
@keyframes la-delete-one {
  0%, 0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  11.43% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  11.52% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  75.24% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  88.57%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-delete-two {
  0%, 3.81% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  15.24% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  15.33% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  83.81% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  97.14%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-delete-fx-dot-1 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  12.38% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  24.76%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  77.14%, 100% { transform: scale(0); }
}
@keyframes la-delete-fx-dot-2 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  19.05% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  31.43%, 57.14% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  67.62%, 100% { transform: scale(0); }
}
@keyframes la-delete-fx-dot-3 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  25.71% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  38.1%, 47.62% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  58.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-delete .la-delete__one, .la-delete .la-delete__two, .la-delete .la-delete__fx-dot-1, .la-delete .la-delete__fx-dot-2, .la-delete .la-delete__fx-dot-3 { animation: none !important; } }
`

export function DeleteIcon({ size = 24, animate, className, ...props }: DeleteIconProps) {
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
      className={`la-delete${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
      <path className="la-delete__one" pathLength={1} d="m12 9 6 6" />
      <path className="la-delete__two" pathLength={1} d="m18 9-6 6" />
      <circle className="la-delete__fx-dot-1" cx="9.6" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle className="la-delete__fx-dot-2" cx="13.9" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle className="la-delete__fx-dot-3" cx="18.2" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default DeleteIcon
