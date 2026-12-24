import { type SVGProps, useId } from 'react'

export interface LetterFPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// F is for flag, a Finnish one: the cloth rolls out from the pole between the two arms, white cross and all, waves
// run along it in the wind, and it is rolled in again.
const css = `
.la-letter-f-playful .la-letter-f-playful__fx-flag { opacity: 0; }
.la-letter-f-playful .la-letter-f-playful__open { transform: translateX(-17px); }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-1 { transform-box: view-box; transform-origin: 6px 0; }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-2 { transform-box: view-box; transform-origin: 7.9px 0; }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-4 { transform-box: view-box; transform-origin: 11.7px 0; }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-5 { transform-box: view-box; transform-origin: 13.6px 0; }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-6 { transform-box: view-box; transform-origin: 15.5px 0; }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-7 { transform-box: view-box; transform-origin: 17.4px 0; }
.la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-8 { transform-box: view-box; transform-origin: 19.2px 0; }
.la-letter-f-playful:hover .la-letter-f-playful__letter, .la-letter-f-playful.la-on .la-letter-f-playful__letter { animation: la-letter-f-playful-letter 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag { animation: la-letter-f-playful-flag 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__open, .la-letter-f-playful.la-on .la-letter-f-playful__open { animation: la-letter-f-playful-roll 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__arm-a, .la-letter-f-playful.la-on .la-letter-f-playful__arm-a { animation: la-letter-f-playful-arms 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__arm-b, .la-letter-f-playful.la-on .la-letter-f-playful__arm-b { animation: la-letter-f-playful-arms 1.25s both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-1, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-1 { animation: la-letter-f-playful-wave-1 1.25s linear both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-2, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-2 { animation: la-letter-f-playful-wave-2 1.25s linear both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-4, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-4 { animation: la-letter-f-playful-wave-4 1.25s linear both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-5, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-5 { animation: la-letter-f-playful-wave-5 1.25s linear both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-6, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-6 { animation: la-letter-f-playful-wave-6 1.25s linear both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-7, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-7 { animation: la-letter-f-playful-wave-7 1.25s linear both; }
.la-letter-f-playful:hover .la-letter-f-playful__fx-flag-cloth-8, .la-letter-f-playful.la-on .la-letter-f-playful__fx-flag-cloth-8 { animation: la-letter-f-playful-wave-8 1.25s linear both; }
@keyframes la-letter-f-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.2% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-letter-f-playful-flag {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-letter-f-playful-roll {
  0% { transform: translate(-15px, 0px); animation-timing-function: linear; }
  3.2% { transform: translate(-15px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: none; animation-timing-function: linear; }
  74.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.8% { transform: translate(-15px, 0px); animation-timing-function: steps(1, end); }
  91.2%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.4% { opacity: 0; animation-timing-function: steps(1, end); }
  76.8%, 100% { opacity: 1; }
}
@keyframes la-letter-f-playful-wave-1 {
  0%, 3.2% { transform: none; }
  12% { transform: skewY(2.3deg); }
  19.6% { transform: skewY(-13.7deg); }
  27.2% { transform: skewY(-9.7deg); }
  34.8% { transform: skewY(13.7deg); }
  42.4% { transform: skewY(9.7deg); }
  50% { transform: skewY(-13.7deg); }
  57.6% { transform: skewY(-9.7deg); }
  65.2% { transform: skewY(13.7deg); }
  72.8% { transform: skewY(9.8deg); }
  80.8% { transform: skewY(-1.6deg); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-wave-2 {
  0%, 3.2% { transform: none; }
  12% { transform: translateY(0.08px) skewY(1.4deg); }
  19.6% { transform: translateY(-0.46px) skewY(23.5deg); }
  27.2% { transform: translateY(-0.32px) skewY(-5.6deg); }
  34.8% { transform: translateY(0.46px) skewY(-23.5deg); }
  42.4% { transform: translateY(0.32px) skewY(5.6deg); }
  50% { transform: translateY(-0.46px) skewY(23.5deg); }
  57.6% { transform: translateY(-0.32px) skewY(-5.6deg); }
  65.2% { transform: translateY(0.46px) skewY(-23.5deg); }
  72.8% { transform: translateY(0.33px) skewY(5.5deg); }
  80.8% { transform: translateY(-0.05px) skewY(2.9deg); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-wave-4 {
  0%, 3.2% { transform: none; }
  12% { transform: translateY(-0.03px) skewY(-6deg); }
  19.6% { transform: translateY(0.81px) skewY(-12.7deg); }
  27.2% { transform: translateY(0.13px) skewY(24.2deg); }
  34.8% { transform: translateY(-0.81px) skewY(12.7deg); }
  42.4% { transform: translateY(-0.13px) skewY(-24.2deg); }
  50% { transform: translateY(0.81px) skewY(-12.7deg); }
  57.6% { transform: translateY(0.13px) skewY(24.1deg); }
  65.2% { transform: translateY(-0.81px) skewY(12.7deg); }
  72.8% { transform: translateY(-0.14px) skewY(-24deg); }
  80.8% { transform: translateY(0.09px) skewY(-1.5deg); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-wave-5 {
  0%, 3.2% { transform: none; }
  12% { transform: translateY(-0.23px) skewY(0.8deg); }
  19.6% { transform: translateY(0.38px) skewY(-31.7deg); }
  27.2% { transform: translateY(0.98px) skewY(-3.6deg); }
  34.8% { transform: translateY(-0.38px) skewY(31.7deg); }
  42.4% { transform: translateY(-0.98px) skewY(3.6deg); }
  50% { transform: translateY(0.38px) skewY(-31.7deg); }
  57.6% { transform: translateY(0.98px) skewY(-3.7deg); }
  65.2% { transform: translateY(-0.38px) skewY(31.7deg); }
  72.8% { transform: translateY(-0.98px) skewY(3.8deg); }
  80.8% { transform: translateY(0.04px) skewY(-4.2deg); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-wave-6 {
  0%, 3.2% { transform: none; }
  12% { transform: translateY(-0.2px) skewY(8.4deg); }
  19.6% { transform: translateY(-0.8px) skewY(-16.7deg); }
  27.2% { transform: translateY(0.86px) skewY(-31.9deg); }
  34.8% { transform: translateY(0.8px) skewY(16.7deg); }
  42.4% { transform: translateY(-0.86px) skewY(31.9deg); }
  50% { transform: translateY(-0.8px) skewY(-16.5deg); }
  57.6% { transform: translateY(0.86px) skewY(-31.8deg); }
  65.2% { transform: translateY(0.8px) skewY(16.5deg); }
  72.8% { transform: translateY(-0.86px) skewY(31.9deg); }
  80.8% { transform: translateY(-0.1px) skewY(-1.8deg); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-wave-7 {
  0%, 3.2% { transform: none; }
  12% { transform: translateY(0.08px) skewY(8deg); }
  19.6% { transform: translateY(-1.37px) skewY(27.6deg); }
  27.2% { transform: translateY(-0.32px) skewY(-31.3deg); }
  34.8% { transform: translateY(1.37px) skewY(-27.7deg); }
  42.4% { transform: translateY(0.32px) skewY(31.3deg); }
  50% { transform: translateY(-1.36px) skewY(27.5deg); }
  57.6% { transform: translateY(-0.32px) skewY(-31.3deg); }
  65.2% { transform: translateY(1.36px) skewY(-27.6deg); }
  72.8% { transform: translateY(0.33px) skewY(31.1deg); }
  80.8% { transform: translateY(-0.16px) skewY(3.6deg); }
  90.4%, 100% { transform: none; }
}
@keyframes la-letter-f-playful-wave-8 {
  0%, 3.2% { transform: none; }
  12% { transform: translateY(0.33px) skewY(-1deg); }
  19.6% { transform: translateY(-0.43px) skewY(40.5deg); }
  27.2% { transform: translateY(-1.41px) skewY(4.2deg); }
  34.8% { transform: translateY(0.42px) skewY(-40.6deg); }
  42.4% { transform: translateY(1.41px) skewY(-4.2deg); }
  50% { transform: translateY(-0.42px) skewY(40.6deg); }
  57.6% { transform: translateY(-1.41px) skewY(4.2deg); }
  65.2% { transform: translateY(0.42px) skewY(-40.5deg); }
  72.8% { transform: translateY(1.41px) skewY(-4.2deg); }
  80.8% { transform: translateY(-0.04px) skewY(5.8deg); }
  90.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-f-playful .la-letter-f-playful__letter, .la-letter-f-playful .la-letter-f-playful__fx-flag, .la-letter-f-playful .la-letter-f-playful__open, .la-letter-f-playful .la-letter-f-playful__arm-a, .la-letter-f-playful .la-letter-f-playful__arm-b, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-1, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-2, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-4, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-5, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-6, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-7, .la-letter-f-playful .la-letter-f-playful__fx-flag-cloth-8 { animation: none !important; } }
`

export function LetterFPlayfulIcon({ size = 24, animate, className, ...props }: LetterFPlayfulIconProps) {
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
      className={`la-letter-f-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-letter-f-playful-unrolled-${uid}`}>
          <path className="la-letter-f-playful__open" d="M5 0h19v18H5z" />
        </clipPath>
      </defs>
      <g className="la-letter-f-playful__letter">
        <path d="M6 12h8" />
        <path d="M6 20V5a1 1 0 0 1 1-1h11" />
      </g>
      <g className="la-letter-f-playful__fx-flag">
        <path className="la-letter-f-playful__fx-flag-bit" d="M6 20V5a1 1 0 0 1 1-1" />
        <path className="la-letter-f-playful__fx-flag-bit la-letter-f-playful__arm-a" d="M6 12h8" />
        <path className="la-letter-f-playful__fx-flag-bit la-letter-f-playful__arm-b" d="M7 4h11" />
        <g clipPath={`url(#la-letter-f-playful-unrolled-${uid})`}>
          <g fill="currentColor" stroke="none">
            <path className="la-letter-f-playful__fx-flag-cloth-1" d="M6 3h1.9l.5 .3v3.5l-.5 .3h-1.9zM6 8.9h1.9l.5 .3v3.5l-.5 .3h-1.9z" />
            <path className="la-letter-f-playful__fx-flag-cloth-2" d="M7.9 3h2v4.1h-2zM7.9 8.9h2V13h-2z" />
            <path className="la-letter-f-playful__fx-flag-cloth-4" d="M11.7 3h1.9l.5 .3v3.5l-.5 .3h-1.9zM11.7 8.9h1.9l.5 .3v3.5l-.5 .3h-1.9z" />
            <path className="la-letter-f-playful__fx-flag-cloth-5" d="M13.6 3h1.9l.5 .3v3.5l-.5 .3h-1.9zM13.6 8.9h1.9l.5 .3v3.5l-.5 .3h-1.9z" />
            <path className="la-letter-f-playful__fx-flag-cloth-6" d="M15.5 3h1.9l.5 .3v3.5l-.5 .3h-1.9zM15.5 8.9h1.9l.5 .3v3.5l-.5 .3h-1.9z" />
            <path className="la-letter-f-playful__fx-flag-cloth-7" d="M17.4 3h1.8l.5 .3v3.5l-.5 .3h-1.8zM17.4 8.9h1.8l.5 .3v3.5l-.5 .3h-1.8z" />
            <path className="la-letter-f-playful__fx-flag-cloth-8" d="M19.2 3H21a1 1 0 0 1 1 1V7.1H19.2zM19.2 8.9H22V12a1 1 0 0 1-1 1H19.2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterFPlayfulIcon
