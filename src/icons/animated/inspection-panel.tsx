import { type SVGProps, useId } from 'react'

export interface InspectionPanelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The four screws of the cover are driven home one after another, clockwise: each dot opens into a slotted screw
// head, turns once and closes up again.
const css = `
.la-inspection-panel .la-inspection-panel__fx-screw1 { transform-box: view-box; transform-origin: 7px 7px; opacity: 0; }
.la-inspection-panel .la-inspection-panel__fx-screw2 { transform-box: view-box; transform-origin: 17px 7px; opacity: 0; }
.la-inspection-panel .la-inspection-panel__fx-screw3 { transform-box: view-box; transform-origin: 17px 17px; opacity: 0; }
.la-inspection-panel .la-inspection-panel__fx-screw4 { transform-box: view-box; transform-origin: 7px 17px; opacity: 0; }
.la-inspection-panel .la-inspection-panel__slot1 { transform-box: view-box; transform-origin: 7px 7px; }
.la-inspection-panel .la-inspection-panel__slot2 { transform-box: view-box; transform-origin: 17px 7px; }
.la-inspection-panel .la-inspection-panel__slot3 { transform-box: view-box; transform-origin: 17px 17px; }
.la-inspection-panel .la-inspection-panel__slot4 { transform-box: view-box; transform-origin: 7px 17px; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw1, .la-inspection-panel.la-on .la-inspection-panel__fx-screw1 { animation: la-inspection-panel-turn1 1s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw2, .la-inspection-panel.la-on .la-inspection-panel__fx-screw2 { animation: la-inspection-panel-turn2 1s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw3, .la-inspection-panel.la-on .la-inspection-panel__fx-screw3 { animation: la-inspection-panel-turn3 1s both; }
.la-inspection-panel:hover .la-inspection-panel__fx-screw4, .la-inspection-panel.la-on .la-inspection-panel__fx-screw4 { animation: la-inspection-panel-turn4 1s both; }
.la-inspection-panel:hover .la-inspection-panel__dot1, .la-inspection-panel.la-on .la-inspection-panel__dot1 { animation: la-inspection-panel-under1 1s both; }
.la-inspection-panel:hover .la-inspection-panel__slot1, .la-inspection-panel.la-on .la-inspection-panel__slot1 { animation: la-inspection-panel-cut1 1s both; }
.la-inspection-panel:hover .la-inspection-panel__dot2, .la-inspection-panel.la-on .la-inspection-panel__dot2 { animation: la-inspection-panel-under2 1s both; }
.la-inspection-panel:hover .la-inspection-panel__slot2, .la-inspection-panel.la-on .la-inspection-panel__slot2 { animation: la-inspection-panel-cut2 1s both; }
.la-inspection-panel:hover .la-inspection-panel__dot3, .la-inspection-panel.la-on .la-inspection-panel__dot3 { animation: la-inspection-panel-under3 1s both; }
.la-inspection-panel:hover .la-inspection-panel__slot3, .la-inspection-panel.la-on .la-inspection-panel__slot3 { animation: la-inspection-panel-cut3 1s both; }
.la-inspection-panel:hover .la-inspection-panel__dot4, .la-inspection-panel.la-on .la-inspection-panel__dot4 { animation: la-inspection-panel-under4 1s both; }
.la-inspection-panel:hover .la-inspection-panel__slot4, .la-inspection-panel.la-on .la-inspection-panel__slot4 { animation: la-inspection-panel-cut4 1s both; }
@keyframes la-inspection-panel-turn1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: rotate(60deg); animation-timing-function: linear; }
  43% { opacity: 1; transform: rotate(300deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { opacity: 1; transform: rotate(360deg) scale(.4); animation-timing-function: steps(1, end); }
  63.1%, 100% { opacity: 0; }
}
@keyframes la-inspection-panel-turn2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: rotate(60deg); animation-timing-function: linear; }
  54% { opacity: 1; transform: rotate(300deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74% { opacity: 1; transform: rotate(360deg) scale(.4); animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; }
}
@keyframes la-inspection-panel-turn3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: rotate(60deg); animation-timing-function: linear; }
  65% { opacity: 1; transform: rotate(300deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85% { opacity: 1; transform: rotate(360deg) scale(.4); animation-timing-function: steps(1, end); }
  85.1%, 100% { opacity: 0; }
}
@keyframes la-inspection-panel-turn4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49% { opacity: 1; transform: rotate(60deg); animation-timing-function: linear; }
  76% { opacity: 1; transform: rotate(300deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: rotate(360deg) scale(.4); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; }
}
@keyframes la-inspection-panel-under1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  63%, 100% { opacity: 1; }
}
@keyframes la-inspection-panel-cut1 {
  0%, 5% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 46% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59% { transform: scale(0); animation-timing-function: steps(1, end); }
  64%, 100% { transform: none; }
}
@keyframes la-inspection-panel-under2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 1; }
}
@keyframes la-inspection-panel-cut2 {
  0%, 16% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: scale(0); animation-timing-function: steps(1, end); }
  75%, 100% { transform: none; }
}
@keyframes la-inspection-panel-under3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 1; }
}
@keyframes la-inspection-panel-cut3 {
  0%, 27% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81% { transform: scale(0); animation-timing-function: steps(1, end); }
  86%, 100% { transform: none; }
}
@keyframes la-inspection-panel-under4 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  36% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-inspection-panel-cut4 {
  0%, 38% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 79% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: scale(0); animation-timing-function: steps(1, end); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-inspection-panel .la-inspection-panel__fx-screw1, .la-inspection-panel .la-inspection-panel__fx-screw2, .la-inspection-panel .la-inspection-panel__fx-screw3, .la-inspection-panel .la-inspection-panel__fx-screw4, .la-inspection-panel .la-inspection-panel__dot1, .la-inspection-panel .la-inspection-panel__slot1, .la-inspection-panel .la-inspection-panel__dot2, .la-inspection-panel .la-inspection-panel__slot2, .la-inspection-panel .la-inspection-panel__dot3, .la-inspection-panel .la-inspection-panel__slot3, .la-inspection-panel .la-inspection-panel__dot4, .la-inspection-panel .la-inspection-panel__slot4 { animation: none !important; } }
`

export function InspectionPanelIcon({ size = 24, animate, className, ...props }: InspectionPanelIconProps) {
  const id = `la-inspection-panel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-inspection-panel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-slot1`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-inspection-panel__slot1" d="M5.7 7h2.6" stroke="#000" strokeWidth={1.1} />
        </mask>
        <mask id={`${id}-slot2`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-inspection-panel__slot2" d="M15.7 7h2.6" stroke="#000" strokeWidth={1.1} />
        </mask>
        <mask id={`${id}-slot3`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-inspection-panel__slot3" d="M15.7 17h2.6" stroke="#000" strokeWidth={1.1} />
        </mask>
        <mask id={`${id}-slot4`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-inspection-panel__slot4" d="M5.7 17h2.6" stroke="#000" strokeWidth={1.1} />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-inspection-panel__dot1" d="M7 7h.01" />
      <path className="la-inspection-panel__fx-screw1" mask={`url(#${id}-slot1)`} fill="currentColor" stroke="none" fillRule="evenodd" d="M4.5 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z" />
      <path className="la-inspection-panel__dot2" d="M17 7h.01" />
      <path className="la-inspection-panel__fx-screw2" mask={`url(#${id}-slot2)`} fill="currentColor" stroke="none" fillRule="evenodd" d="M14.5 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z" />
      <path className="la-inspection-panel__dot3" d="M17 17h.01" />
      <path className="la-inspection-panel__fx-screw3" mask={`url(#${id}-slot3)`} fill="currentColor" stroke="none" fillRule="evenodd" d="M14.5 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z" />
      <path className="la-inspection-panel__dot4" d="M7 17h.01" />
      <path className="la-inspection-panel__fx-screw4" mask={`url(#${id}-slot4)`} fill="currentColor" stroke="none" fillRule="evenodd" d="M4.5 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z" />
    </svg>
  )
}

export default InspectionPanelIcon
