import { type SVGProps } from 'react'

export interface PenToolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawing a path: the pen sets an anchor point, swings over to the other side drawing the curve with its nib, and sets the second anchor;
// the path holds for a beat and runs off as the pen swings back into its place.
const css = `
.la-pen-tool .la-pen-tool__fx-curve, .la-pen-tool .la-pen-tool__fx-from, .la-pen-tool .la-pen-tool__fx-to { opacity: 0; }
.la-pen-tool .la-pen-tool__pen { transform-box: view-box; transform-origin: 12px 12px; }
.la-pen-tool .la-pen-tool__fx-from, .la-pen-tool .la-pen-tool__fx-to { transform-box: fill-box; transform-origin: center; }
.la-pen-tool:hover .la-pen-tool__pen, .la-pen-tool.la-on .la-pen-tool__pen { animation: la-pen-tool-pen 1.06s both; }
.la-pen-tool:hover .la-pen-tool__fx-from, .la-pen-tool.la-on .la-pen-tool__fx-from { animation: la-pen-tool-from 1.06s both; }
.la-pen-tool:hover .la-pen-tool__fx-to, .la-pen-tool.la-on .la-pen-tool__fx-to { animation: la-pen-tool-to 1.06s both; }
.la-pen-tool:hover .la-pen-tool__fx-curve, .la-pen-tool.la-on .la-pen-tool__fx-curve { animation: la-pen-tool-curve 1.06s both; }
@keyframes la-pen-tool-pen {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.92%, 21.7% { transform: translateY(2.4px) rotate(-7deg) scale(0.7); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  52.83%, 65.09% { transform: translateY(2.4px) rotate(97deg) scale(0.7); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.34%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pen-tool-from {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  16.98% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.47%, 66.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.58% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  74.06%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-pen-tool-to {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  49.06% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.55%, 74.53% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.08% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  82.55%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-pen-tool-curve {
  0% { opacity: 0; stroke-dasharray: 1.02 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  21.7% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  52.83%, 65.09% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  81.13% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  81.32%, 100% { opacity: 0; stroke-dasharray: 1.02 3; stroke-dashoffset: -.98; }
}
@media (prefers-reduced-motion: reduce) { .la-pen-tool .la-pen-tool__pen, .la-pen-tool .la-pen-tool__fx-from, .la-pen-tool .la-pen-tool__fx-to, .la-pen-tool .la-pen-tool__fx-curve { animation: none !important; } }
`

export function PenToolIcon({ size = 24, animate, className, ...props }: PenToolIconProps) {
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
      className={`la-pen-tool${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pen-tool__pen">
        <path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18" />
        <path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z" />
        <path d="m3 3 6.586 6.586" />
        <circle cx="11" cy="11" r="2" />
      </g>
      <path className="la-pen-tool__fx-curve" pathLength={1} d="M4.22 8.32A9.87 9.87 0 0 1 19.78 8.32" />
      <rect className="la-pen-tool__fx-from" x="2.32" y="6.42" width="3.8" height="3.8" rx=".6" fill="currentColor" stroke="none" />
      <rect className="la-pen-tool__fx-to" x="17.88" y="6.42" width="3.8" height="3.8" rx=".6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default PenToolIcon
