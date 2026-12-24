import { type SVGProps, useId } from 'react'

export interface LockKeyholePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone is looking through the keyhole: it goes dark inside, the shackle swings up and an eye opens in the
// keyhole, looks left, looks right and blinks; then the shackle slams shut and there is only a keyhole.
const css = `
.la-lock-keyhole-playful .la-lock-keyhole-playful__shackle { transform-box: view-box; transform-origin: 7px 10px; }
.la-lock-keyhole-playful .la-lock-keyhole-playful__fx-ink { transform-box: view-box; transform-origin: 12px 16px; }
.la-lock-keyhole-playful .la-lock-keyhole-playful__lids { transform-box: view-box; transform-origin: 12px 16px; }
.la-lock-keyhole-playful .la-lock-keyhole-playful__fx-eye, .la-lock-keyhole-playful .la-lock-keyhole-playful__fx-ink { opacity: 0; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__lock, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__lock { animation: la-lock-keyhole-playful-lock 1.4s both; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__shackle, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__shackle { animation: la-lock-keyhole-playful-shackle 1.4s both; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__fx-ink, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__fx-ink { animation: la-lock-keyhole-playful-show-ink 1.4s both; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__dot, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__dot { animation: la-lock-keyhole-playful-dot 1.4s both; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__fx-eye, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__fx-eye { animation: la-lock-keyhole-playful-show-eye 1.4s both; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__lids, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__lids { animation: la-lock-keyhole-playful-lids 1.4s both; }
.la-lock-keyhole-playful:hover .la-lock-keyhole-playful__look, .la-lock-keyhole-playful.la-on .la-lock-keyhole-playful__look { animation: la-lock-keyhole-playful-look 1.4s both; }
@keyframes la-lock-keyhole-playful-lock {
  0% { transform: none; animation-timing-function: linear; }
  75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.857% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  89.286%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-playful-shackle {
  0% { transform: none; animation-timing-function: linear; }
  10.714% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.143% { transform: translate(2.071px, 2.071px) rotate(-45deg); animation-timing-function: linear; }
  65.714% { transform: translate(2.071px, 2.071px) rotate(-45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-playful-show-ink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  1.429% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.714% { opacity: 1; transform: none; animation-timing-function: linear; }
  77.143% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  87.857% { opacity: 1; transform: scale(.28); animation-timing-function: steps(1, end); }
  87.929%, 100% { opacity: 0; transform: scale(.28); }
}
@keyframes la-lock-keyhole-playful-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.571% { opacity: 0; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 1; }
}
@keyframes la-lock-keyhole-playful-show-eye {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.286% { opacity: 1; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; }
}
@keyframes la-lock-keyhole-playful-lids {
  0% { transform: scaleY(.12); animation-timing-function: linear; }
  15.714% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.286% { transform: none; animation-timing-function: linear; }
  57.857% { transform: none; animation-timing-function: ease-in-out; }
  60.714% { transform: scaleY(.12); animation-timing-function: ease-in-out; }
  64.286% { transform: none; animation-timing-function: linear; }
  68.571% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.286% { transform: scaleY(.12); animation-timing-function: steps(1, end); }
  77.143%, 100% { transform: none; }
}
@keyframes la-lock-keyhole-playful-look {
  0% { transform: none; animation-timing-function: linear; }
  28.571% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.571% { transform: translateX(-2.1px); animation-timing-function: linear; }
  42.143% { transform: translateX(-2.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.571% { transform: translateX(2.1px); animation-timing-function: linear; }
  59.286% { transform: translateX(2.1px); animation-timing-function: steps(1, end); }
  60.714%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lock-keyhole-playful .la-lock-keyhole-playful__lock, .la-lock-keyhole-playful .la-lock-keyhole-playful__shackle, .la-lock-keyhole-playful .la-lock-keyhole-playful__fx-ink, .la-lock-keyhole-playful .la-lock-keyhole-playful__dot, .la-lock-keyhole-playful .la-lock-keyhole-playful__fx-eye, .la-lock-keyhole-playful .la-lock-keyhole-playful__lids, .la-lock-keyhole-playful .la-lock-keyhole-playful__look { animation: none !important; } }
`

export function LockKeyholePlayfulIcon({ size = 24, animate, className, ...props }: LockKeyholePlayfulIconProps) {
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
      className={`la-lock-keyhole-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-lock-keyhole-playful-above-${uid}`}>
          <path d="M-4-4h32v14H-4z" />
        </clipPath>
        <clipPath id={`la-lock-keyhole-playful-body-${uid}`}>
          <rect x="3" y="10" width="18" height="12" rx="2" />
        </clipPath>
        <mask id={`la-lock-keyhole-playful-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-lock-keyhole-playful__lids">
            <path className="la-lock-keyhole-playful__fx-eye" fill="#000" stroke="none" d="M5.8 16C8 13.4 9.9 12.3 12 12.3s4 1.1 6.2 3.7C16 18.6 14.1 19.7 12 19.7S8 18.6 5.8 16z" />
            <circle className="la-lock-keyhole-playful__look" cx="12" cy="16" r="1.9" fill="#fff" stroke="none" />
          </g>
        </mask>
      </defs>
      <g className="la-lock-keyhole-playful__lock">
        <circle className="la-lock-keyhole-playful__dot" cx="12" cy="16" r="1" />
        <g clipPath={`url(#la-lock-keyhole-playful-above-${uid})`}>
          <path className="la-lock-keyhole-playful__shackle" d="M7 10V7a5 5 0 0 1 10 0v3" />
        </g>
        <rect x="3" y="10" width="18" height="12" rx="2" />
        <g mask={`url(#la-lock-keyhole-playful-eye-${uid})`}>
          <g clipPath={`url(#la-lock-keyhole-playful-body-${uid})`}>
            <circle className="la-lock-keyhole-playful__fx-ink" cx="12" cy="16" r="11" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LockKeyholePlayfulIcon
