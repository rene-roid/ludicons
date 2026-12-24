import { type SVGProps, useId } from 'react'

export interface CheeseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ripens: the holes in the cheese close up until it is one plain wedge, then they open again one after another, the
// one in the middle first, then the two at its edges.
const css = `
.la-cheese .la-cheese__fx-wedge { opacity: 0; }
.la-cheese .la-cheese__eye { transform-box: view-box; transform-origin: 11px 11.2px; }
.la-cheese .la-cheese__eye-left { transform-box: view-box; transform-origin: 2px 16px; }
.la-cheese .la-cheese__eye-low { transform-box: view-box; transform-origin: 16px 21px; }
.la-cheese:hover .la-cheese__fx-wedge, .la-cheese.la-on .la-cheese__fx-wedge { animation: la-cheese-wedge 0.88s both; }
.la-cheese:hover .la-cheese__plain, .la-cheese.la-on .la-cheese__plain { animation: la-cheese-plain 0.88s both; }
.la-cheese:hover .la-cheese__eye, .la-cheese.la-on .la-cheese__eye { animation: la-cheese-eye 0.88s both; }
.la-cheese:hover .la-cheese__eye-left, .la-cheese.la-on .la-cheese__eye-left { animation: la-cheese-eye-left 0.88s both; }
.la-cheese:hover .la-cheese__eye-low, .la-cheese.la-on .la-cheese__eye-low { animation: la-cheese-eye-low 0.88s both; }
@keyframes la-cheese-wedge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.14% { opacity: 1; animation-timing-function: steps(1, end); }
  97.73%, 100% { opacity: 0; }
}
@keyframes la-cheese-plain {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.14% { opacity: 0; animation-timing-function: steps(1, end); }
  97.73%, 100% { opacity: 1; }
}
@keyframes la-cheese-eye {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.68%, 38.64% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  67.05%, 100% { transform: none; }
}
@keyframes la-cheese-eye-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.68%, 52.27% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80.68%, 100% { transform: none; }
}
@keyframes la-cheese-eye-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.68%, 65.91% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94.32%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cheese .la-cheese__fx-wedge, .la-cheese .la-cheese__plain, .la-cheese .la-cheese__eye, .la-cheese .la-cheese__eye-left, .la-cheese .la-cheese__eye-low { animation: none !important; } }
`

export function CheeseIcon({ size = 24, animate, className, ...props }: CheeseIconProps) {
  const id = `la-cheese-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cheese${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-inside`}>
          <path d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.882a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24z" />
        </clipPath>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-cheese__eye" fill="#000" stroke="none" d="M14 11a3 3 0 0 1-6 0 5 5 0 0 1 6 0" />
          <path className="la-cheese__eye-left" fill="#000" stroke="none" d="M.9 13.7c.05.7.6 1.3 1.3 1.3a1 1 0 0 1 0 2c-.7 0-1.25.6-1.3 1.3H-1v-4.6z" />
          <path className="la-cheese__eye-low" fill="#000" stroke="none" d="M13.7 22.1c.7-.05 1.3-.6 1.3-1.3a1 1 0 0 1 2 0c0 .7.6 1.25 1.3 1.3V24h-4.6z" />
        </mask>
      </defs>
      <g className="la-cheese__plain">
        <path d="M14 11a3 3 0 0 1-6 0 5 5 0 0 1 6 0" />
        <path d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2h-1.75a.28.28 0 0 1-.265-.25 2 2 0 0 0-3.97 0 .28.28 0 0 1-.265.25H4a2 2 0 0 1-2-2v-.75a.28.28 0 0 1 .25-.265 2 2 0 0 0-.046-3.975.21.21 0 0 1-.204-.214v-2.678a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24z" />
        <path d="M22 11h-8" />
        <path d="M8 11H2" />
      </g>
      <g className="la-cheese__fx-wedge">
        <g mask={`url(#${id}-eyes)`}>
          <path className="la-cheese__fx-wedge-outline" d="M14.292 2.436a1.55 1.55 0 0 1 1.463-.088l.278.13A10.33 10.33 0 0 1 22 11v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.882a2 2 0 0 1 .952-1.703l6.062-3.732a.3.3 0 0 1 .27-.002A2.5 2.5 0 0 0 13 3.5l-.002-.104a.3.3 0 0 1 .122-.24zM2 11h20" />
          <g clipPath={`url(#${id}-inside)`}>
            <circle className="la-cheese__eye-left la-cheese__fx-wedge-left" cx="2" cy="16" r="2" />
            <circle className="la-cheese__eye-low la-cheese__fx-wedge-low" cx="16" cy="21" r="2" />
          </g>
        </g>
        <path className="la-cheese__eye la-cheese__fx-wedge-eye" d="M14 11a3 3 0 0 1-6 0 5 5 0 0 1 6 0" />
      </g>
    </svg>
  )
}

export default CheeseIcon
