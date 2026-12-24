import { type SVGProps, useId } from 'react'

export interface TrashLeafIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compost: the lid flips up, an apple core is lobbed in and the lid slams (as in trash). It feeds the leaf: green
// ink rises out of the stem and fills it to the tip, white vein and all, then sinks back.
const css = `
.la-trash-leaf { overflow: visible; }
.la-trash-leaf .la-trash-leaf__lid { transform-box: view-box; transform-origin: 21px 6px; }
.la-trash-leaf .la-trash-leaf__fx-rim { opacity: 0; }
.la-trash-leaf .la-trash-leaf__fx-litter { opacity: 0; }
.la-trash-leaf .la-trash-leaf__fx-litter-spin { transform-origin: 0 0; }
.la-trash-leaf .la-trash-leaf__fx-ink { opacity: 0; }
.la-trash-leaf:hover .la-trash-leaf__lid, .la-trash-leaf.la-on .la-trash-leaf__lid { animation: la-trash-leaf-lid 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-rim, .la-trash-leaf.la-on .la-trash-leaf__fx-rim { animation: la-trash-leaf-rim-show 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__can, .la-trash-leaf.la-on .la-trash-leaf__can { animation: la-trash-leaf-slam 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-litter-toss, .la-trash-leaf.la-on .la-trash-leaf__fx-litter-toss { animation: la-trash-leaf-toss 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-litter-arc, .la-trash-leaf.la-on .la-trash-leaf__fx-litter-arc { animation: la-trash-leaf-arc 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-litter-spin, .la-trash-leaf.la-on .la-trash-leaf__fx-litter-spin { animation: la-trash-leaf-spin 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-litter, .la-trash-leaf.la-on .la-trash-leaf__fx-litter { animation: la-trash-leaf-litter-show 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__sap, .la-trash-leaf.la-on .la-trash-leaf__sap { animation: la-trash-leaf-sap 1.2s both; }
.la-trash-leaf:hover .la-trash-leaf__fx-ink, .la-trash-leaf.la-on .la-trash-leaf__fx-ink { animation: la-trash-leaf-ink-show 1.2s both; }
@keyframes la-trash-leaf-lid {
  0% { transform: none; animation-timing-function: linear; }
  3.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: rotate(48deg); animation-timing-function: linear; }
  43.33% { transform: rotate(48deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.83%, 100% { transform: none; }
}
@keyframes la-trash-leaf-rim-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.75% { opacity: 1; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; }
}
@keyframes la-trash-leaf-slam {
  0% { transform: none; animation-timing-function: linear; }
  55.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.67%, 100% { transform: none; }
}
@keyframes la-trash-leaf-toss {
  0% { transform: translate(-1.6px, 11px); animation-timing-function: linear; }
  9.17% { transform: translate(-1.6px, 11px); animation-timing-function: linear; }
  47.5%, 100% { transform: translate(9.6px, 11px); }
}
@keyframes la-trash-leaf-arc {
  0% { transform: none; animation-timing-function: linear; }
  9.17% { transform: none; animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  29.58% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  47.5%, 100% { transform: translate(0px, -1px); }
}
@keyframes la-trash-leaf-spin {
  0% { transform: scale(.3); animation-timing-function: linear; }
  5% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { transform: rotate(-14deg); animation-timing-function: linear; }
  47.5%, 100% { transform: rotate(24deg); }
}
@keyframes la-trash-leaf-litter-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  47.5%, 100% { opacity: 0; }
}
@keyframes la-trash-leaf-sap {
  0% { transform: none; animation-timing-function: linear; }
  55% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83% { transform: translate(11.5px, -11.5px); animation-timing-function: linear; }
  80% { transform: translate(11.5px, -11.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-trash-leaf-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.58% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trash-leaf .la-trash-leaf__lid, .la-trash-leaf .la-trash-leaf__fx-rim, .la-trash-leaf .la-trash-leaf__can, .la-trash-leaf .la-trash-leaf__fx-litter-toss, .la-trash-leaf .la-trash-leaf__fx-litter-arc, .la-trash-leaf .la-trash-leaf__fx-litter-spin, .la-trash-leaf .la-trash-leaf__fx-litter, .la-trash-leaf .la-trash-leaf__sap, .la-trash-leaf .la-trash-leaf__fx-ink { animation: none !important; } }
`

export function TrashLeafIcon({ size = 24, animate, className, ...props }: TrashLeafIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`la-trash-leaf-open-${uid}`}>
          <path d="M-12-14h48V5.5H4V24h-16z" />
        </clipPath>
        <clipPath id={`la-trash-leaf-sap-${uid}`}>
          <path className="la-trash-leaf__sap" d="M-1 10 23 34 11 46-13 22z" />
        </clipPath>
        <mask id={`la-trash-leaf-vein-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.6} d="M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333" />
        </mask>
        <mask id={`la-trash-leaf-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g clipPath={`url(#la-trash-leaf-sap-${uid})`}>
            <path className="la-trash-leaf__fx-ink" fill="#000" stroke="none" d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5" />
          </g>
        </mask>
      </defs>
      <g className="la-trash-leaf__fx-litter" clipPath={`url(#la-trash-leaf-open-${uid})`}>
        <g className="la-trash-leaf__fx-litter-toss">
          <g className="la-trash-leaf__fx-litter-arc">
            <g className="la-trash-leaf__fx-litter-spin">
              <path className="la-trash-leaf__fx-litter-core" fill="currentColor" strokeWidth={.6} d="M-2.7-3C-1.8-4-.7-3.6 0-3.2C.7-3.6 1.8-4 2.7-3C2.9-1.6 1.1-1.4 1.1.2S2.6 2 2.3 3.2C1.5 4 .7 3.7 0 3.8C-.7 3.7-1.5 4-2.3 3.2C-2.6 2-1.1 1.8-1.1.2S-2.9-1.6-2.7-3z" />
              <path className="la-trash-leaf__fx-litter-stem" strokeWidth={1.2} d="M0-3.4.5-5" />
              <path className="la-trash-leaf__fx-litter-sprig" fill="currentColor" stroke="none" d="M0-4.1C-.3-5.8-1.6-6.4-3-6.1-2.9-4.7-1.7-3.8 0-4.1z" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-trash-leaf__can">
        <path d="M10 11v3.123" />
        <path d="M14 11h.01" />
        <path d="M19 6v2.483" />
        <path d="M8 22H7a2 2 0 0 1-2-2V6" />
        <path className="la-trash-leaf__fx-rim" d="M5 6h14" />
        <path d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5" />
        <g mask={`url(#la-trash-leaf-dry-${uid})`}>
          <path d="M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333" />
        </g>
        <g clipPath={`url(#la-trash-leaf-sap-${uid})`}>
          <path className="la-trash-leaf__fx-ink" mask={`url(#la-trash-leaf-vein-${uid})`} fill="currentColor" stroke="none" d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5" />
        </g>
        <g className="la-trash-leaf__lid">
          <path d="M3 6h18" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </g>
      </g>
    </svg>
  )
}

export default TrashLeafIcon
