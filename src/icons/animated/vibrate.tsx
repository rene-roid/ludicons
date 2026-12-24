import { type SVGProps, useId } from 'react'

export interface VibrateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A call comes in: the old buzz dies away, the screen lights up with the caller on it, and the phone rattles, brrr,
// brrr, throwing out its two waves each time; then the call is swiped up and answered.
const css = `
.la-vibrate .la-vibrate__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-vibrate .la-vibrate__fx-call { opacity: 0; }
.la-vibrate:hover .la-vibrate__phone, .la-vibrate.la-on .la-vibrate__phone { animation: la-vibrate-buzz 1.2s both; }
.la-vibrate:hover .la-vibrate__left, .la-vibrate.la-on .la-vibrate__left { animation: la-vibrate-left 1.2s both; }
.la-vibrate:hover .la-vibrate__right, .la-vibrate.la-on .la-vibrate__right { animation: la-vibrate-right 1.2s both; }
.la-vibrate:hover .la-vibrate__fx-call, .la-vibrate.la-on .la-vibrate__fx-call { animation: la-vibrate-call-show 1.2s both; }
.la-vibrate:hover .la-vibrate__swipe, .la-vibrate.la-on .la-vibrate__swipe { animation: la-vibrate-swipe 1.2s both; }
@keyframes la-vibrate-buzz {
  0% { transform: none; animation-timing-function: linear; }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.08% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.25% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.42% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; animation-timing-function: linear; }
  53.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.25% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.42% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.58% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17%, 100% { transform: none; }
}
@keyframes la-vibrate-left {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  3.33% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { opacity: 1; transform: translate(-1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  12.58% { opacity: 0; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  40% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5% { opacity: 1; transform: translate(-1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-vibrate-right {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  3.33% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { opacity: 1; transform: translate(1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  12.58% { opacity: 0; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  40% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5% { opacity: 1; transform: translate(1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-vibrate-call-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 0; }
}
@keyframes la-vibrate-swipe {
  0% { transform: none; animation-timing-function: linear; }
  80.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  92.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-vibrate .la-vibrate__phone, .la-vibrate .la-vibrate__left, .la-vibrate .la-vibrate__right, .la-vibrate .la-vibrate__fx-call, .la-vibrate .la-vibrate__swipe { animation: none !important; } }
`

export function VibrateIcon({ size = 24, animate, className, ...props }: VibrateIconProps) {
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
      className={`la-vibrate${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-vibrate-caller-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path fill="#000" stroke="none" d="M12 7.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM8.9 15.4a3.1 3.1 0 0 1 6.2 0z" />
        </mask>
        <clipPath id={`la-vibrate-screen-${uid}`}>
          <rect className="la-vibrate__swipe" x="5" y="3" width="14" height="17" />
        </clipPath>
      </defs>
      <path className="la-vibrate__left" d="m2 8 2 2-2 2 2 2-2 2" />
      <path className="la-vibrate__right" d="m22 8-2 2 2 2-2 2 2 2" />
      <g className="la-vibrate__phone">
        <rect x="8" y="5" width="8" height="14" rx="2" />
        <g clipPath={`url(#la-vibrate-screen-${uid})`}>
          <rect className="la-vibrate__fx-call" mask={`url(#la-vibrate-caller-${uid})`} x="8" y="5" width="8" height="14" rx="2" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default VibrateIcon
