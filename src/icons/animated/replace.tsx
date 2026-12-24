import { useId, type SVGProps } from 'react'

export interface ReplaceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swapped: a brand-new solid tile pops up in the empty slot, follows the arrow over and drops on the old square, knocking it out of the
// bottom of the frame and taking its place; then its shine opens up and it is the square that lives there now.
const css = `
.la-replace { overflow: visible; }
.la-replace .la-replace__fx-new { opacity: 0; }
.la-replace .la-replace__fx-new, .la-replace .la-replace__shade { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-replace .la-replace__old { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-replace .la-replace__hollow { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-replace .la-replace__shade { transform: translate(60px, 0); }
.la-replace:hover .la-replace__fx-new, .la-replace.la-on .la-replace__fx-new { animation: la-replace-new-on 1.15s steps(1, end) both, la-replace-new 1.15s both; }
.la-replace:hover .la-replace__shade, .la-replace.la-on .la-replace__shade { animation: la-replace-new 1.15s both; }
.la-replace:hover .la-replace__old, .la-replace.la-on .la-replace__old { animation: la-replace-old 1.15s both, la-replace-old-ink 1.15s steps(1, end) both; }
.la-replace:hover .la-replace__hollow, .la-replace.la-on .la-replace__hollow { animation: la-replace-hollow 1.15s both; }
@keyframes la-replace-new-on {
  0% { opacity: 0; }
  2.61% { opacity: 1; }
  92.17%, 100% { opacity: 0; }
}
@keyframes la-replace-new {
  0%, 2.61% { transform: translate(11px, -11px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.04%, 20% { transform: translate(11px, -11px); animation-timing-function: linear; }
  22.72% { transform: translate(9.83px, -11.21px); animation-timing-function: linear; }
  25.43% { transform: translate(8.37px, -11.43px); animation-timing-function: linear; }
  28.15% { transform: translate(6.67px, -11.59px); animation-timing-function: linear; }
  30.87% { transform: translate(4.84px, -11.52px); animation-timing-function: linear; }
  33.59% { transform: translate(3.06px, -10.95px); animation-timing-function: linear; }
  36.3% { transform: translate(1.51px, -9.39px); animation-timing-function: linear; }
  39.02% { transform: translate(0.41px, -6.11px); animation-timing-function: linear; }
  41.74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-replace-old {
  0%, 36.43% { transform: none; animation-timing-function: linear; }
  41.74% { transform: translateY(10px) rotate(-6deg); animation-timing-function: ease-out; }
  53.04% { transform: translate(-1px, 13.5px) rotate(-24deg) scale(.35); }
  53.13% { transform: none; }
  100% { transform: none; }
}
@keyframes la-replace-old-ink {
  0% { opacity: 1; }
  53.04% { opacity: 0; }
  92.17%, 100% { opacity: 1; }
}
@keyframes la-replace-hollow {
  0%, 78.26% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92.17% { transform: scale(1); }
  100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { .la-replace .la-replace__fx-new, .la-replace .la-replace__shade, .la-replace .la-replace__old, .la-replace .la-replace__hollow { animation: none !important; } }
`

export function ReplaceIcon({ size = 24, animate, className, ...props }: ReplaceIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-replace-clear-${uid}`
  const openId = `la-replace-open-${uid}`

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
      className={`la-replace${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-replace__shade" x=".5" y="11.5" width="12" height="12" rx="3" fill="black" stroke="none" />
        </mask>
        <mask id={openId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" stroke="none" />
          <rect className="la-replace__hollow" x="4" y="15" width="5" height="5" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M14 4a1 1 0 0 1 1-1" />
      <path d="M15 10a1 1 0 0 1-1-1" />
      <path d="M21 4a1 1 0 0 0-1-1" />
      <path d="M21 9a1 1 0 0 1-1 1" />
      <g mask={`url(#${clearId})`}>
        <path d="m3 7 3 3 3-3" />
        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
      </g>
      <g className="la-replace__old">
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </g>
      <g mask={`url(#${openId})`}>
        <rect className="la-replace__fx-new" x="3" y="14" width="7" height="7" rx="1" fill="currentColor" />
      </g>
    </svg>
  )
}

export default ReplaceIcon
