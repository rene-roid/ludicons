import { type SVGProps, useId } from 'react'

export interface ScanPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught it: a butterfly flutters up into the viewfinder and off into one corner, the frame snaps after it, it flutters away to the other, the frame after
// it, until it settles in the middle; the brackets lock on and the picture develops from top to bottom, a white butterfly on black. Then it folds away.
// The wings beat from the body, each half closing towards it; the picture is the same butterfly, cut out of a solid square.
const css = `
.la-scan-playful .la-scan-playful__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-playful .la-scan-playful__fx-fly { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-scan-playful .la-scan-playful__fx-pic { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-playful .la-scan-playful__fx-fly-w { transform-box: view-box; transform-origin: 0px 0px; opacity: 0; }
.la-scan-playful:hover .la-scan-playful__frame, .la-scan-playful.la-on .la-scan-playful__frame { animation: la-scan-playful-frame 1.65s both; }
.la-scan-playful:hover .la-scan-playful__fx-fly, .la-scan-playful.la-on .la-scan-playful__fx-fly { animation: la-scan-playful-fly 1.65s both; }
.la-scan-playful:hover .la-scan-playful__fx-pic, .la-scan-playful.la-on .la-scan-playful__fx-pic { animation: la-scan-playful-pic 1.65s both; }
.la-scan-playful:hover .la-scan-playful__fx-fly-w, .la-scan-playful.la-on .la-scan-playful__fx-fly-w { animation: la-scan-playful-fly-w 0.16s 0.06s 7 both; }
@keyframes la-scan-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.88%, 18.18% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.3% { transform: translate(3.4px, -3.3px) scale(0.66); }
  40% { transform: translate(3.2px, -3.3px) scale(0.66); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.15% { transform: translate(-3.4px, 3.2px) scale(0.66); }
  58% { transform: translate(-3.3px, 3.2px) scale(0.66); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { transform: scale(.78); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74% { transform: scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81%, 86% { transform: scale(.78); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.79%, 100% { transform: none; }
}
@keyframes la-scan-playful-fly {
  0% { opacity: 0; transform: translate(12px, 13px) scale(.2); animation-timing-function: steps(1, end); }
  3.64% { opacity: 1; transform: translate(12px, 13px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.12% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.06% { opacity: 1; transform: translate(16.4px, 8px) rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.58% { opacity: 1; transform: translate(15.2px, 9.4px) rotate(8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.3% { opacity: 1; transform: translate(7.6px, 15.4px) rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.18% { opacity: 1; transform: translate(9px, 14.6px) rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 80% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scan-playful-pic {
  0% { opacity: 0; transform: translateY(-5.4px) scaleY(0); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: translateY(-5.4px) scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79%, 85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-scan-playful-fly-w {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: scaleX(.4); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-playful .la-scan-playful__frame, .la-scan-playful .la-scan-playful__fx-fly, .la-scan-playful .la-scan-playful__fx-pic, .la-scan-playful .la-scan-playful__fx-fly-w { animation: none !important; } }
`

export function ScanPlayfulIcon({ size = 24, animate, className, ...props }: ScanPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pictureId = `la-scan-playful-picture-${uid}`
  const undevelopedId = `la-scan-playful-undeveloped-${uid}`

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
      className={`la-scan-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={pictureId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g transform="translate(12 12)" fill="black" stroke="none">
            <path d="M0 .9C.6-1.6 2-3.3 3.5-3.2 4.9-3.1 4.7-.9 3.3 0 4.3.7 4 3 2.6 3 1.4 3 .5 2 0 .9z" />
            <path d="M0 .9C-.6-1.6-2-3.3-3.5-3.2-4.9-3.1-4.7-.9-3.3 0-4.3.7-4 3-2.6 3-1.4 3-.5 2 0 .9z" />
            <path stroke="black" strokeWidth={1.1} d="M0-1.4V3M0-1.2-.9-3.4M0-1.2.9-3.4" />
          </g>
        </mask>
        <mask id={undevelopedId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-scan-playful__fx-pic" x="6.6" y="6.6" width="10.8" height="10.8" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-scan-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#${undevelopedId})`}>
      <g className="la-scan-playful__fx-fly" fill="currentColor" stroke="none">
        <path className="la-scan-playful__fx-fly-w" d="M0 .9C.6-1.6 2-3.3 3.5-3.2 4.9-3.1 4.7-.9 3.3 0 4.3.7 4 3 2.6 3 1.4 3 .5 2 0 .9z" />
        <path className="la-scan-playful__fx-fly-w" d="M0 .9C-.6-1.6-2-3.3-3.5-3.2-4.9-3.1-4.7-.9-3.3 0-4.3.7-4 3-2.6 3-1.4 3-.5 2 0 .9z" />
        <path className="la-scan-playful__fx-fly-b" stroke="currentColor" strokeWidth={1.1} d="M0-1.4V3M0-1.2-.9-3.4M0-1.2.9-3.4" />
      </g>
      </g>
      <g mask={`url(#${pictureId})`}>
        <rect className="la-scan-playful__fx-pic" x="6.6" y="6.6" width="10.8" height="10.8" rx="1.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ScanPlayfulIcon
