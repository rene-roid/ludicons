import { type SVGProps, useId } from 'react'

export interface HandTruckPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live delivery: the truck is stood upright with a thud, it goes dark inside the big parcel and a pair of eyes opens
// in there; they look left, look right, blink, and the truck is heaved back onto its wheel to roll on.
const css = `
.la-hand-truck-playful .la-hand-truck-playful__truck { transform-box: view-box; transform-origin: 10px 20px; }
.la-hand-truck-playful .la-hand-truck-playful__fx-dark { opacity: 0; transform: translate(0px, -8px); }
.la-hand-truck-playful .la-hand-truck-playful__fx-lids { opacity: 0; transform: scaleY(0); transform-box: fill-box; transform-origin: center; }
.la-hand-truck-playful:hover .la-hand-truck-playful__truck, .la-hand-truck-playful.la-on .la-hand-truck-playful__truck { animation: la-hand-truck-playful-tip 1.3s both; }
.la-hand-truck-playful:hover .la-hand-truck-playful__fx-dark, .la-hand-truck-playful.la-on .la-hand-truck-playful__fx-dark { animation: la-hand-truck-playful-dark 1.3s both; }
.la-hand-truck-playful:hover .la-hand-truck-playful__fx-lids, .la-hand-truck-playful.la-on .la-hand-truck-playful__fx-lids { animation: la-hand-truck-playful-blink 1.3s both; }
.la-hand-truck-playful:hover .la-hand-truck-playful__look, .la-hand-truck-playful.la-on .la-hand-truck-playful__look { animation: la-hand-truck-playful-look 1.3s both; }
@keyframes la-hand-truck-playful-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.69% { transform: translate(-2.6px, 0px) rotate(23deg); animation-timing-function: linear; }
  73.08% { transform: translate(-2.6px, 0px) rotate(23deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.31%, 100% { transform: none; }
}
@keyframes la-hand-truck-playful-dark {
  0% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: linear; }
  17.69% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  69.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.92%, 100% { opacity: 1; transform: translate(0px, -8px); }
}
@keyframes la-hand-truck-playful-blink {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: linear; }
  28.46% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.85% { opacity: 1; transform: scaleY(1); animation-timing-function: linear; }
  56.92% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: scaleY(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.85% { opacity: 1; transform: scaleY(1); animation-timing-function: linear; }
  67.69% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.54%, 100% { opacity: 1; transform: scaleY(0); }
}
@keyframes la-hand-truck-playful-look {
  0% { transform: none; animation-timing-function: linear; }
  36.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.77% { transform: translate(-0.7px, 0px); animation-timing-function: linear; }
  46.92% { transform: translate(-0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.31% { transform: translate(0.7px, 0px); animation-timing-function: linear; }
  60% { transform: translate(0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-truck-playful .la-hand-truck-playful__truck, .la-hand-truck-playful .la-hand-truck-playful__fx-dark, .la-hand-truck-playful .la-hand-truck-playful__fx-lids, .la-hand-truck-playful .la-hand-truck-playful__look { animation: none !important; } }
`

export function HandTruckPlayfulIcon({ size = 24, animate, className, ...props }: HandTruckPlayfulIconProps) {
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
      className={`la-hand-truck-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-hand-truck-playful-parcel-${uid}`}>
          <rect x="-4.27" y="-3.66" width="8.54" height="7.32" rx="1" />
        </clipPath>
        <mask id={`la-hand-truck-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-hand-truck-playful__look">
            <g className="la-hand-truck-playful__fx-lids" fill="#000" stroke="none">
              <ellipse cx="-1.5" cy="0" rx="1" ry="1.9" />
              <ellipse cx="1.5" cy="0" rx="1" ry="1.9" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-hand-truck-playful__truck">
        <g transform="translate(16.92 10.53) rotate(-25)">
          <g mask={`url(#la-hand-truck-playful-eyes-${uid})`}>
            <g clipPath={`url(#la-hand-truck-playful-parcel-${uid})`}>
              <path className="la-hand-truck-playful__fx-dark" fill="currentColor" stroke="none" d="M-4.5-3.8h9v7.6h-9z" />
            </g>
          </g>
        </g>
        <path d="m15.614 7.108-2.115-4.53a1 1 0 0 0-1.329-.484l-2.3 1.073a1 1 0 0 0-.484 1.33l4.783 10.247a1 1 0 0 0 1.329.483l5.925-2.765a1 1 0 0 0 .483-1.329l-2.245-4.81a1 1 0 0 0-1.329-.484l-6.831 3.188" />
        <path d="M2 3.268a2 2 0 0 1 2.812.886l7 15a2 2 0 0 0 2.659.967L20 17.54" />
        <circle cx="10" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default HandTruckPlayfulIcon
