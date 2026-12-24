import { type SVGProps, useId } from 'react'

export interface TrashLeafIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compost: the lid lifts on its hinge and colour runs up from the stem until the leaf is solid with a white vein; the
// lid comes down again, and the colour sinks back into the stem.
const css = `
.la-trash-leaf { overflow: visible; }
.la-trash-leaf .la-trash-leaf__lid { transform-box: view-box; transform-origin: 21px 6px; }
.la-trash-leaf .la-trash-leaf__fx-ink { opacity: 0; }
.la-trash-leaf:hover .la-trash-leaf__lid, .la-trash-leaf.la-on .la-trash-leaf__lid { animation: la-trash-leaf-lid 1s both; }
.la-trash-leaf:hover .la-trash-leaf__sap, .la-trash-leaf.la-on .la-trash-leaf__sap { animation: la-trash-leaf-sap 1s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-ink, .la-trash-leaf.la-on .la-trash-leaf__fx-ink { animation: la-trash-leaf-ink 1s both; }
@keyframes la-trash-leaf-lid {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 43% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-trash-leaf-sap {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 65% { transform: translate(11.5px, -11.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-trash-leaf-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trash-leaf .la-trash-leaf__lid, .la-trash-leaf .la-trash-leaf__sap, .la-trash-leaf .la-trash-leaf__fx-ink { animation: none !important; } }
`

export function TrashLeafIcon({ size = 24, animate, className, ...props }: TrashLeafIconProps) {
  const id = `la-trash-leaf-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-trash-leaf${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sap`}>
          <path className="la-trash-leaf__sap" d="M-1 10 23 34 11 46-13 22z" />
        </clipPath>
        <mask id={`${id}-vein`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.6} d="M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-sap)`}>
            <path className="la-trash-leaf__fx-ink" fill="#000" stroke="none" d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5" />
          </g>
        </mask>
      </defs>
      <path d="M10 11v3.123" />
      <path d="M14 11h.01" />
      <path d="M19 6v2.483" />
      <path d="M8 22H7a2 2 0 0 1-2-2V6" />
      <path d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333" />
      </g>
      <g clipPath={`url(#${id}-sap)`}>
        <path className="la-trash-leaf__fx-ink" mask={`url(#${id}-vein)`} fill="currentColor" stroke="none" d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5" />
      </g>
      <g className="la-trash-leaf__lid">
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </g>
    </svg>
  )
}

export default TrashLeafIcon
