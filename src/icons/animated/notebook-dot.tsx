import { type SVGProps, useId } from 'react'

export interface NotebookDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New notes piling up: the dot swells into a solid badge and counts them, 1, 2, 3, the notebook knocked down a little
// by each one; then they are read and it is a dot again.
const css = `
.la-notebook-dot__fx-badge, .la-notebook-dot__fx-n1, .la-notebook-dot__fx-n2, .la-notebook-dot__fx-n3 { opacity: 0; }
.la-notebook-dot__fx-badge { transform-box: view-box; transform-origin: 18px 5px; }
.la-notebook-dot:hover .la-notebook-dot__dip, .la-notebook-dot.la-on .la-notebook-dot__dip { animation: la-notebook-dot-dip 1.15s both; }
.la-notebook-dot:hover .la-notebook-dot__dot, .la-notebook-dot.la-on .la-notebook-dot__dot { animation: la-notebook-dot-dot 1.15s both; }
.la-notebook-dot:hover .la-notebook-dot__fx-badge, .la-notebook-dot.la-on .la-notebook-dot__fx-badge { animation: la-notebook-dot-badge 1.15s both; }
.la-notebook-dot:hover .la-notebook-dot__fx-n1, .la-notebook-dot.la-on .la-notebook-dot__fx-n1 { animation: la-notebook-dot-n1 1.15s both; }
.la-notebook-dot:hover .la-notebook-dot__fx-n2, .la-notebook-dot.la-on .la-notebook-dot__fx-n2 { animation: la-notebook-dot-n2 1.15s both; }
.la-notebook-dot:hover .la-notebook-dot__fx-n3, .la-notebook-dot.la-on .la-notebook-dot__fx-n3 { animation: la-notebook-dot-n3 1.15s both; }
@keyframes la-notebook-dot-dip {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: none; animation-timing-function: steps(1, end); }
  38% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; animation-timing-function: steps(1, end); }
  56% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-notebook-dot-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  88% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-notebook-dot-badge {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(-2.736px, 2.964px) scale(1.855); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { opacity: 1; transform: translate(-2.4px, 2.6px) scale(1.75); animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: translate(-2.736px, 2.964px) scale(1.855); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { opacity: 1; transform: translate(-2.4px, 2.6px) scale(1.75); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translate(-2.736px, 2.964px) scale(1.855); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: translate(-2.4px, 2.6px) scale(1.75); animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: translate(-2.4px, 2.6px) scale(1.75); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-notebook-dot-n1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  37% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-notebook-dot-n2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  37% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-notebook-dot-n3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-dot .la-notebook-dot__dip, .la-notebook-dot .la-notebook-dot__dot, .la-notebook-dot .la-notebook-dot__fx-badge, .la-notebook-dot .la-notebook-dot__fx-n1, .la-notebook-dot .la-notebook-dot__fx-n2, .la-notebook-dot .la-notebook-dot__fx-n3 { animation: none !important; } }
`

export function NotebookDotIcon({ size = 24, animate, className, ...props }: NotebookDotIconProps) {
  const id = `la-notebook-dot-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-notebook-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-notebook-dot__fx-badge" cx="18" cy="5" r="5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-count`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-notebook-dot__fx-n1" d="m14 6 2-1.4v6.2" stroke="#000" strokeWidth={1.9} />
          <path className="la-notebook-dot__fx-n2" d="M13.6 6.1c.3-2.4 4-2.2 4 .1 0 1.7-3.6 2.7-4 4.6h4.2" stroke="#000" strokeWidth={1.9} />
          <path className="la-notebook-dot__fx-n3" d="M13.7 4.8h3.8l-2.2 2.4c3.3-.2 3 3.6.4 3.6-1 0-1.8-.4-2.2-1.1" stroke="#000" strokeWidth={1.9} />
        </mask>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <g className="la-notebook-dot__dip">
          <path d="M16 11.75V22" />
          <path d="M2 6h4" />
          <path d="M2 10h4" />
          <path d="M2 14h4" />
          <path d="M2 18h4" />
          <path d="M20 11.75V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5.65" />
        </g>
      </g>
      <circle className="la-notebook-dot__dot" cx="18" cy="5" r="3" />
      <g mask={`url(#${id}-count)`}>
        <circle className="la-notebook-dot__fx-badge" cx="18" cy="5" r="4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default NotebookDotIcon
