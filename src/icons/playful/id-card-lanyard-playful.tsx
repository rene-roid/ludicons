import { useId, type SVGProps } from 'react'

export interface IdCardLanyardPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Smile for the badge: the camera flashes and it is a bad one, only the eyes peep in at the bottom; it flashes again,
// far too close, nothing but eyes; the third flash gets the photo right. Each flash clears from the middle outwards.
const css = `
.la-id-card-lanyard-playful .la-id-card-lanyard-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 13px; }
.la-id-card-lanyard-playful { overflow: visible; }
.la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-low, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-close, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-flash { opacity: 0; }
.la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-close-in { transform-box: view-box; transform-origin: 12px 21px; }
.la-id-card-lanyard-playful .la-id-card-lanyard-playful__person-in { transform-box: view-box; transform-origin: 12px 22px; }
.la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-star { transform: scale(0); transform-box: view-box; transform-origin: 21.5px 3.5px; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__person, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__person { animation: la-id-card-lanyard-playful-person 1.15s steps(1, end) both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__person-in, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__person-in { animation: la-id-card-lanyard-playful-person-in 1.15s both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-flash, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-flash { animation: la-id-card-lanyard-playful-fx-flash 1.15s steps(1, end) both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-star, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-star { animation: la-id-card-lanyard-playful-fx-star 1.15s both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-low, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-low { animation: la-id-card-lanyard-playful-fx-low 1.15s steps(1, end) both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-low-in, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-low-in { animation: la-id-card-lanyard-playful-fx-low-in 1.15s both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-low-lid, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-low-lid { animation: la-id-card-lanyard-playful-fx-low-lid 1.15s steps(1, end) both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-close, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-close { animation: la-id-card-lanyard-playful-fx-close 1.15s steps(1, end) both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__fx-close-in, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__fx-close-in { animation: la-id-card-lanyard-playful-fx-close-in 1.15s both; }
.la-id-card-lanyard-playful:hover .la-id-card-lanyard-playful__hole, .la-id-card-lanyard-playful.la-on .la-id-card-lanyard-playful__hole { animation: la-id-card-lanyard-playful-clear 1.15s both; }
@keyframes la-id-card-lanyard-playful-person {
  0% { opacity: 1; }
  10.43% { opacity: 0; }
  60.87%, 100% { opacity: 1; }
}
@keyframes la-id-card-lanyard-playful-person-in {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.87% { transform: scale(.7); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-playful-fx-flash {
  0% { opacity: 0; }
  10.43% { opacity: 1; }
  18.7% { opacity: 0; }
  36.52% { opacity: 1; }
  44.78% { opacity: 0; }
  60.87% { opacity: 1; }
  77.39% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-id-card-lanyard-playful-fx-star {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  5.22% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.22% { transform: scale(0) rotate(45deg); animation-timing-function: steps(1, end); }
  31.3% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.3% { transform: scale(0) rotate(45deg); animation-timing-function: steps(1, end); }
  55.65% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.65%, 100% { transform: scale(0) rotate(45deg); }
}
@keyframes la-id-card-lanyard-playful-fx-low {
  0% { opacity: 0; }
  10.43% { opacity: 1; }
  36.52%, 100% { opacity: 0; }
}
@keyframes la-id-card-lanyard-playful-fx-low-in {
  0%, 13.04% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-playful-fx-low-lid {
  0% { opacity: 0; }
  28.7% { opacity: 1; }
  33.04%, 100% { opacity: 0; }
}
@keyframes la-id-card-lanyard-playful-fx-close {
  0% { opacity: 0; }
  36.52% { opacity: 1; }
  60.87%, 100% { opacity: 0; }
}
@keyframes la-id-card-lanyard-playful-fx-close-in {
  0%, 38.26% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-playful-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  10.43% { transform: scale(0); animation-timing-function: linear; }
  13.04% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  18.7% { transform: none; animation-timing-function: steps(1, end); }
  36.52% { transform: scale(0); animation-timing-function: linear; }
  39.13% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  44.78% { transform: none; animation-timing-function: steps(1, end); }
  60.87% { transform: scale(0); animation-timing-function: linear; }
  65.22% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  77.39% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-id-card-lanyard-playful .la-id-card-lanyard-playful__hole, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__person, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__person-in, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-flash, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-star, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-low, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-low-in, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-low-lid, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-close, .la-id-card-lanyard-playful .la-id-card-lanyard-playful__fx-close-in { animation: none !important; } }
`

export function IdCardLanyardPlayfulIcon({ size = 24, animate, className, ...props }: IdCardLanyardPlayfulIconProps) {
  const id = `la-id-card-lanyard-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-id-card-lanyard-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-photo`}><path d="M6 10h12v11H6z" /></clipPath>
        <mask id={`${id}-low`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path fill="#000" stroke="none" d="M9.2 17.8h2v2.4h-2zM12.8 17.8h2v2.4h-2z" />
        </mask>
        <mask id={`${id}-close`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.7} d="M9.6 14.2v.9M14.4 14.2v.9" />
        </mask>
        <mask id={`${id}-flash`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-id-card-lanyard-playful__hole" cx="12" cy="13" r="14" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M13.5 8h-3" />
      <path d="m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3" />
      <path d="m9 2 3 6" />
      <g className="la-id-card-lanyard-playful__person">
        <g className="la-id-card-lanyard-playful__person-in">
          <path d="M16 22a4 4 0 0 0-8 0" />
          <circle cx="12" cy="15" r="3" />
        </g>
      </g>
      <g className="la-id-card-lanyard-playful__fx-low" clipPath={`url(#${id}-photo)`}>
        <g className="la-id-card-lanyard-playful__fx-low-in">
          <path className="la-id-card-lanyard-playful__fx-low-in-art" mask={`url(#${id}-low)`} fill="currentColor" stroke="none" d="M7 22v-2.4a5 4.8 0 0 1 10 0V22z" />
          <path className="la-id-card-lanyard-playful__fx-low-lid" fill="currentColor" stroke="none" d="M8.8 17.4h6.4v3H8.8z" />
        </g>
      </g>
      <g className="la-id-card-lanyard-playful__fx-close" clipPath={`url(#${id}-photo)`}>
        <g className="la-id-card-lanyard-playful__fx-close-in"><circle className="la-id-card-lanyard-playful__fx-close-in-art" mask={`url(#${id}-close)`} cx="12" cy="17" r="6" fill="currentColor" stroke="none" /></g>
      </g>
      <g mask={`url(#${id}-flash)`}><rect className="la-id-card-lanyard-playful__fx-flash" x="5" y="4" width="14" height="18" rx="2" fill="currentColor" /></g>
      <path className="la-id-card-lanyard-playful__fx-star" fill="currentColor" stroke="none" d="M21.5 -0.7000000000000002q0.55 3.65 4.2 4.2-3.65 0.55-4.2 4.2-0.55-3.65-4.2-4.2 3.65-0.55 4.2-4.2z" />
    </svg>
  )
}

export default IdCardLanyardPlayfulIcon
