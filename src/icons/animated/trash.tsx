import { type SVGProps, useId } from 'react'

export interface TrashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thrown away: the lid lifts on its hinge, the two ribs of the can drop out at the bottom while new ones come down
// from the rim, like things falling in, and the lid comes down over them.
const css = `
.la-trash { overflow: visible; }
.la-trash .la-trash__lid { transform-box: view-box; transform-origin: 21px 6px; }
.la-trash:hover .la-trash__lid, .la-trash.la-on .la-trash__lid { animation: la-trash-lid 0.96s both; }
.la-trash:hover .la-trash__rib-1, .la-trash.la-on .la-trash__rib-1 { animation: la-trash-rib-1 0.96s both; }
.la-trash:hover .la-trash__rib-2, .la-trash.la-on .la-trash__rib-2 { animation: la-trash-rib-2 0.96s both; }
@keyframes la-trash-lid {
  0%, 2.08% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22.92%, 40.63% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.92%, 100% { transform: none; }
}
@keyframes la-trash-rib-1 {
  0%, 17.71% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  37.5% { transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  37.6%, 45.83% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  85.42%, 100% { transform: none; }
}
@keyframes la-trash-rib-2 {
  0%, 23.96% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  43.75% { transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  43.85%, 52.08% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-trash .la-trash__lid, .la-trash .la-trash__rib-1, .la-trash .la-trash__rib-2 { animation: none !important; } }
`

export function TrashIcon({ size = 24, animate, className, ...props }: TrashIconProps) {
  const id = `la-trash-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-trash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-inside`}>
          <path d="M5 7.4h14V21H5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-inside)`}>
        <path className="la-trash__rib-1" d="M10 11v6" />
        <path className="la-trash__rib-2" d="M14 11v6" />
      </g>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <g className="la-trash__lid">
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </g>
    </svg>
  )
}

export default TrashIcon
