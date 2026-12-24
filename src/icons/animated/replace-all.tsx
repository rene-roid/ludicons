import { useId, type SVGProps } from 'react'

export interface ReplaceAllIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swapped, the lot: a brand-new solid tile pops up in the empty slot, follows the arrow over and drops on the pile, knocking all three old
// ones out of the bottom; then it fans out into three new ones, which settle in as the usual pile.
const css = `
.la-replace-all { overflow: visible; }
.la-replace-all .la-replace-all__fx-new, .la-replace-all .la-replace-all__fx-second, .la-replace-all .la-replace-all__fx-third { opacity: 0; }
.la-replace-all .la-replace-all__fx-new, .la-replace-all .la-replace-all__shade { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-replace-all .la-replace-all__old { transform-box: view-box; transform-origin: 11.5px 17.5px; }
.la-replace-all .la-replace-all__hollow { transform-box: view-box; transform-origin: 6.5px 17.5px; }
.la-replace-all .la-replace-all__shade { transform: translate(60px, 0); }
.la-replace-all:hover .la-replace-all__fx-new, .la-replace-all.la-on .la-replace-all__fx-new { animation: la-replace-all-new-on 1.15s steps(1, end) both, la-replace-all-new 1.15s both; }
.la-replace-all:hover .la-replace-all__shade, .la-replace-all.la-on .la-replace-all__shade { animation: la-replace-all-new 1.15s both; }
.la-replace-all:hover .la-replace-all__old, .la-replace-all.la-on .la-replace-all__old { animation: la-replace-all-old 1.15s both, la-replace-all-old-ink 1.15s steps(1, end) both; }
.la-replace-all:hover .la-replace-all__hollow, .la-replace-all.la-on .la-replace-all__hollow { animation: la-replace-all-hollow 1.15s both; }
.la-replace-all:hover .la-replace-all__fx-second, .la-replace-all.la-on .la-replace-all__fx-second, .la-replace-all:hover .la-replace-all__fx-third, .la-replace-all.la-on .la-replace-all__fx-third { animation: la-replace-all-fan-on 1.15s steps(1, end) both; }
.la-replace-all:hover .la-replace-all__fx-second-card, .la-replace-all.la-on .la-replace-all__fx-second-card { animation: la-replace-all-second 1.15s both; }
.la-replace-all:hover .la-replace-all__fx-third-card, .la-replace-all.la-on .la-replace-all__fx-third-card { animation: la-replace-all-third 1.15s both; }
.la-replace-all:hover .la-replace-all__peel, .la-replace-all.la-on .la-replace-all__peel { animation: la-replace-all-peel 1.15s both; }
@keyframes la-replace-all-new-on {
  0% { opacity: 0; }
  2.61% { opacity: 1; }
  92.17%, 100% { opacity: 0; }
}
@keyframes la-replace-all-new {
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
@keyframes la-replace-all-old {
  0%, 36.43% { transform: none; animation-timing-function: linear; }
  41.74% { transform: translateY(10px) rotate(-6deg); animation-timing-function: ease-out; }
  53.04% { transform: translate(-1px, 13.5px) rotate(-24deg) scale(.35); }
  53.13% { transform: none; }
  100% { transform: none; }
}
@keyframes la-replace-all-old-ink {
  0% { opacity: 1; }
  53.04% { opacity: 0; }
  92.17%, 100% { opacity: 1; }
}
@keyframes la-replace-all-hollow {
  0%, 78.26% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92.17% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-replace-all-fan-on {
  0% { opacity: 0; }
  45.22% { opacity: 1; }
  92.17%, 100% { opacity: 0; }
}
@keyframes la-replace-all-second {
  0%, 46.96% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-replace-all-third {
  0%, 46.96% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { transform: none; }
  100% { transform: none; }
}
@keyframes la-replace-all-peel {
  0%, 78.26% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92.17% { transform: translateX(2px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-replace-all .la-replace-all__fx-new, .la-replace-all .la-replace-all__shade, .la-replace-all .la-replace-all__old, .la-replace-all .la-replace-all__hollow, .la-replace-all .la-replace-all__fx-second, .la-replace-all .la-replace-all__fx-third, .la-replace-all .la-replace-all__fx-second-card, .la-replace-all .la-replace-all__fx-third-card, .la-replace-all .la-replace-all__peel { animation: none !important; } }
`

export function ReplaceAllIcon({ size = 24, animate, className, ...props }: ReplaceAllIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-replace-all-clear-${uid}`
  const openId = `la-replace-all-open-${uid}`
  const secondId = `la-replace-all-second-${uid}`
  const thirdId = `la-replace-all-third-${uid}`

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
      className={`la-replace-all${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-replace-all__shade" x=".5" y="11.5" width="12" height="12" rx="3" fill="black" stroke="none" />
        </mask>
        <mask id={openId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" stroke="none" />
          <rect className="la-replace-all__hollow" x="4" y="15" width="5" height="5" fill="black" stroke="none" />
        </mask>
        <clipPath id={secondId}><path className="la-replace-all__peel" d="M12 12h6v11h-6z" /></clipPath>
        <clipPath id={thirdId}><path className="la-replace-all__peel" d="M17 12h6v11h-6z" /></clipPath>
      </defs>
      <path d="M14 4a1 1 0 0 1 1-1" />
      <path d="M15 10a1 1 0 0 1-1-1" />
      <path d="M21 4a1 1 0 0 0-1-1" />
      <path d="M21 9a1 1 0 0 1-1 1" />
      <g mask={`url(#${clearId})`}>
        <path d="m3 7 3 3 3-3" />
        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
      </g>
      <g className="la-replace-all__old">
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
        <path d="M19 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
      </g>
      <g className="la-replace-all__fx-third">
        <path className="la-replace-all__fx-third-card" fill="currentColor" stroke="none" d="M17 13h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2z" />
      </g>
      <g className="la-replace-all__fx-second">
        <path className="la-replace-all__fx-second-card" fill="currentColor" stroke="none" d="M12 13h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2z" />
      </g>
      <g mask={`url(#${openId})`}>
        <rect className="la-replace-all__fx-new" x="3" y="14" width="7" height="7" rx="1" fill="currentColor" />
      </g>
    </svg>
  )
}

export default ReplaceAllIcon
