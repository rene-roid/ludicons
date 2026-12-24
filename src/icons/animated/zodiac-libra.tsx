import { type SVGProps } from 'react'

export interface ZodiacLibraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The scales: the dome of the sign opens out into a balance on the same base line; a ball drops into one pan and
// tips it down, a block drops into the other one, and the two hang level.
const css = `
.la-zodiac-libra .la-zodiac-libra__dome { transform-box: view-box; transform-origin: 12px 14px; }
.la-zodiac-libra .la-zodiac-libra__fx-stand { opacity: 0; transform-box: view-box; transform-origin: 12px 20px; }
.la-zodiac-libra .la-zodiac-libra__fx-stand-beam { transform-box: view-box; transform-origin: 12px 14.7px; }
.la-zodiac-libra .la-zodiac-libra__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 5.5px 7.2px; }
.la-zodiac-libra .la-zodiac-libra__fx-box { opacity: 0; transform-box: view-box; transform-origin: 18.5px 7.4px; }
.la-zodiac-libra:hover .la-zodiac-libra__dome, .la-zodiac-libra.la-on .la-zodiac-libra__dome { animation: la-zodiac-libra-dome 1.2s both, la-zodiac-libra-hide-dome 1.2s steps(1, end) both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-stand, .la-zodiac-libra.la-on .la-zodiac-libra__fx-stand { animation: la-zodiac-libra-stand 1.2s both, la-zodiac-libra-show-stand 1.2s steps(1, end) both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-stand-beam, .la-zodiac-libra.la-on .la-zodiac-libra__fx-stand-beam { animation: la-zodiac-libra-stand-beam 1.2s both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-ball, .la-zodiac-libra.la-on .la-zodiac-libra__fx-ball { animation: la-zodiac-libra-ball 1.2s both, la-zodiac-libra-show-ball 1.2s steps(1, end) both; }
.la-zodiac-libra:hover .la-zodiac-libra__fx-box, .la-zodiac-libra.la-on .la-zodiac-libra__fx-box { animation: la-zodiac-libra-box 1.2s both, la-zodiac-libra-show-box 1.2s steps(1, end) both; }
@keyframes la-zodiac-libra-dome {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17%, 90% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-zodiac-libra-hide-dome {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-libra-stand {
  0%, 9.17% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: none; }
  80.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { transform: scale(.6); }
}
@keyframes la-zodiac-libra-show-stand {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-libra-stand-beam {
  0%, 31.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 53.33% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-zodiac-libra-ball {
  0%, 19.17% { transform: translateY(-3.4px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.67% { transform: none; }
  77.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { transform: translateY(-1px); }
}
@keyframes la-zodiac-libra-show-ball {
  0% { opacity: 0; }
  19.17% { opacity: 1; }
  83.33% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-libra-box {
  0%, 40.83% { transform: translateY(-2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.33% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33% { transform: none; }
  77.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { transform: translateY(-1px); }
}
@keyframes la-zodiac-libra-show-box {
  0% { opacity: 0; }
  40.83% { opacity: 1; }
  83.33% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-libra .la-zodiac-libra__dome, .la-zodiac-libra .la-zodiac-libra__fx-stand, .la-zodiac-libra .la-zodiac-libra__fx-stand-beam, .la-zodiac-libra .la-zodiac-libra__fx-ball, .la-zodiac-libra .la-zodiac-libra__fx-box { animation: none !important; } }
`

export function ZodiacLibraIcon({ size = 24, animate, className, ...props }: ZodiacLibraIconProps) {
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
      className={`la-zodiac-libra${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-libra__dome" d="M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21" />
      <path d="M3 20h18" />
      <g className="la-zodiac-libra__fx-stand">
        <path className="la-zodiac-libra__fx-stand-art" fill="currentColor" stroke="none" d="m12 14 3.6 5.4H8.4z" />
        <g className="la-zodiac-libra__fx-stand-beam">
          <path className="la-zodiac-libra__fx-stand-beam-art" d="M5.5 14.7h13" />
          <path className="la-zodiac-libra__fx-stand-beam-art" fill="currentColor" stroke="none" d="M1.3 10.5h8.4a4.2 4.2 0 0 1-8.4 0zM14.3 10.5h8.4a4.2 4.2 0 0 1-8.4 0z" />
          <path className="la-zodiac-libra__fx-ball" fill="currentColor" stroke="none" d="M3.2 7.2a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0z" />
          <path className="la-zodiac-libra__fx-box" fill="currentColor" stroke="none" d="M16.4 5.2h4.2v4.2h-4.2z" />
        </g>
      </g>
    </svg>
  )
}

export default ZodiacLibraIcon
