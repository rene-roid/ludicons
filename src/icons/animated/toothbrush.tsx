import { type SVGProps, useId } from 'react'

export interface ToothbrushIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brushing: toothpaste is squeezed along the bristles, the brush scrubs to and fro twice, two bubbles of foam float
// off it, and the paste is used up as it comes to rest.
const css = `
.la-toothbrush .la-toothbrush__fx-paste, .la-toothbrush .la-toothbrush__fx-foam-1, .la-toothbrush .la-toothbrush__fx-foam-2 { opacity: 0; }
.la-toothbrush .la-toothbrush__fx-foam-1 { transform-box: view-box; transform-origin: 7.4px 8.6px; }
.la-toothbrush .la-toothbrush__fx-foam-2 { transform-box: view-box; transform-origin: 10px 3.6px; }
.la-toothbrush:hover .la-toothbrush__brush, .la-toothbrush.la-on .la-toothbrush__brush { animation: la-toothbrush-brush 1.05s both; }
.la-toothbrush:hover .la-toothbrush__handle, .la-toothbrush.la-on .la-toothbrush__handle { animation: la-toothbrush-handle 1.05s both; }
.la-toothbrush:hover .la-toothbrush__paste, .la-toothbrush.la-on .la-toothbrush__paste { animation: la-toothbrush-paste 1.05s both; }
.la-toothbrush:hover .la-toothbrush__fx-paste, .la-toothbrush.la-on .la-toothbrush__fx-paste { animation: la-toothbrush-fx-paste 1.05s both; }
.la-toothbrush:hover .la-toothbrush__fx-foam-1, .la-toothbrush.la-on .la-toothbrush__fx-foam-1 { animation: la-toothbrush-foam-1 1.05s both; }
.la-toothbrush:hover .la-toothbrush__fx-foam-2, .la-toothbrush.la-on .la-toothbrush__fx-foam-2 { animation: la-toothbrush-foam-2 1.05s both; }
@keyframes la-toothbrush-brush {
  0%, 21.9% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.52% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.38% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.81% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.81%, 100% { transform: none; }
}
@keyframes la-toothbrush-handle {
  0%, 29.52% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95% { stroke-dasharray: 13.57 40; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.38% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.81% { stroke-dasharray: 13.57 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.81%, 100% { stroke-dasharray: 17.55 40; }
}
@keyframes la-toothbrush-paste {
  0% { transform: translate(-10.6px, 10.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.81%, 59.05% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  85.9%, 100% { transform: none; }
}
@keyframes la-toothbrush-fx-paste {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; }
}
@keyframes la-toothbrush-foam-1 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  36.19% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  53.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  67.62% { opacity: 1; transform: translate(-1.2px, -1px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.71% { opacity: 1; transform: translate(-2.4px, -2px) scale(0); animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-toothbrush-foam-2 {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  47.62% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64.76% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.05% { opacity: 1; transform: translate(-1px, -0.3px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  97.14% { opacity: 1; transform: translate(-2px, -0.6px) scale(0); animation-timing-function: steps(1, end); }
  97.24%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-toothbrush .la-toothbrush__brush, .la-toothbrush .la-toothbrush__handle, .la-toothbrush .la-toothbrush__paste, .la-toothbrush .la-toothbrush__fx-paste, .la-toothbrush .la-toothbrush__fx-foam-1, .la-toothbrush .la-toothbrush__fx-foam-2 { animation: none !important; } }
`

export function ToothbrushIcon({ size = 24, animate, className, ...props }: ToothbrushIconProps) {
  const id = `la-toothbrush-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-toothbrush${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-paste`}>
          <path className="la-toothbrush__paste" d="M17-7 5.4 4.6 17 16.2 28.6 4.6z" />
        </clipPath>
      </defs>
      <g className="la-toothbrush__brush">
        <path className="la-toothbrush__handle" d="M15 11c-2 2-4 2-6 4l-7 7" />
        <g clipPath={`url(#${id}-paste)`}>
          <path className="la-toothbrush__fx-paste" fill="currentColor" stroke="none" d="m22 4-7.414 7.414-2-2A2 2 0 0 1 14 6c0-.512.196-1.024.586-1.414A2 2 0 0 1 16 4a2 2 0 0 1 3.262-1.552l2.152 2.138z" />
        </g>
        <path d="m22 4-7.414 7.414-2-2A2 2 0 0 1 14 6c0-.512.196-1.024.586-1.414A2 2 0 0 1 16 4a2 2 0 0 1 3.262-1.552l2.152 2.138" />
      </g>
      <circle className="la-toothbrush__fx-foam-1" strokeWidth={1.6} cx="7.4" cy="8.6" r="2" />
      <circle className="la-toothbrush__fx-foam-2" strokeWidth={1.6} cx="10" cy="3.6" r="1.6" />
    </svg>
  )
}

export default ToothbrushIcon
