import { type SVGProps } from 'react'

export interface AsterismIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turning sky: the three stars back up, then wheel clockwise round the triangle like a constellation over a night, spinning half a turn as each takes the next one's place, overshoot and twinkle to rest.
const css = `
.la-asterism__star, .la-asterism__star-top, .la-asterism__star-br, .la-asterism__star-bl { transform-box: fill-box; transform-origin: center; }
.la-asterism:hover .la-asterism__star-top, .la-asterism.la-on .la-asterism__star-top { animation: la-asterism-wheel-top 1.2s both; }
.la-asterism:hover .la-asterism__star-br, .la-asterism.la-on .la-asterism__star-br { animation: la-asterism-wheel-br 1.2s both; }
.la-asterism:hover .la-asterism__star-bl, .la-asterism.la-on .la-asterism__star-bl { animation: la-asterism-wheel-bl 1.2s both; }
@keyframes la-asterism-wheel-top {
  0% { transform: translate(0.00px, 0.00px) rotate(0deg) scale(1); animation-timing-function: ease-in-out; }
  14% { transform: translate(-0.51px, -0.31px) rotate(-25deg) scale(0.85); animation-timing-function: ease-in; }
  40% { transform: translate(6.28px, 3.81px) rotate(90deg) scale(0.6); animation-timing-function: ease-out; }
  62% { transform: translate(5.97px, 11.70px) rotate(200deg) scale(1.1); animation-timing-function: ease-in-out; }
  72% { transform: translate(6.00px, 11.00px) rotate(172deg) scale(0.96); animation-timing-function: ease-in-out; }
  81% { transform: translate(6.00px, 11.00px) rotate(184deg) scale(1.02); animation-timing-function: ease-in-out; }
  88% { transform: translate(6.00px, 11.00px) rotate(180deg) scale(1); animation-timing-function: steps(1, end); }
  89%, 100% { transform: none; }
}
@keyframes la-asterism-wheel-br {
  0% { transform: translate(0.00px, 0.00px) rotate(0deg) scale(1); animation-timing-function: ease-in-out; }
  14% { transform: translate(0.54px, -0.26px) rotate(-25deg) scale(0.85); animation-timing-function: ease-in; }
  40% { transform: translate(-6.00px, 2.93px) rotate(90deg) scale(0.6); animation-timing-function: ease-out; }
  62% { transform: translate(-12.63px, -0.31px) rotate(200deg) scale(1.1); animation-timing-function: ease-in-out; }
  72% { transform: translate(-12.00px, 0.00px) rotate(172deg) scale(0.96); animation-timing-function: ease-in-out; }
  81% { transform: translate(-12.00px, 0.00px) rotate(184deg) scale(1.02); animation-timing-function: ease-in-out; }
  88% { transform: translate(-12.00px, 0.00px) rotate(180deg) scale(1); animation-timing-function: steps(1, end); }
  89%, 100% { transform: none; }
}
@keyframes la-asterism-wheel-bl {
  0% { transform: translate(0.00px, 0.00px) rotate(0deg) scale(1); animation-timing-function: ease-in-out; }
  14% { transform: translate(0.02px, 0.60px) rotate(-25deg) scale(0.85); animation-timing-function: ease-in; }
  40% { transform: translate(-0.28px, -7.19px) rotate(90deg) scale(0.6); animation-timing-function: ease-out; }
  62% { transform: translate(6.60px, -11.36px) rotate(200deg) scale(1.1); animation-timing-function: ease-in-out; }
  72% { transform: translate(6.00px, -11.00px) rotate(172deg) scale(0.96); animation-timing-function: ease-in-out; }
  81% { transform: translate(6.00px, -11.00px) rotate(184deg) scale(1.02); animation-timing-function: ease-in-out; }
  88% { transform: translate(6.00px, -11.00px) rotate(180deg) scale(1); animation-timing-function: steps(1, end); }
  89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-asterism .la-asterism__star-bl, .la-asterism .la-asterism__star-br, .la-asterism .la-asterism__star-top { animation: none !important; } }
`

export function AsterismIcon({ size = 24, animate, className, ...props }: AsterismIconProps) {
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
      className={`la-asterism${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-asterism__star la-asterism__star-top">
        <path d="M12 2v8" />
        <path d="m8.5 4 7 4" />
        <path d="m8.5 8 7-4" />
      </g>
      <g className="la-asterism__star la-asterism__star-br">
        <path d="m14.5 15 7 4" />
        <path d="m14.5 19 7-4" />
        <path d="M18 13v8" />
      </g>
      <g className="la-asterism__star la-asterism__star-bl">
        <path d="m2.5 15 7 4" />
        <path d="m2.5 19 7-4" />
        <path d="M6 13v8" />
      </g>
    </svg>
  )
}

export default AsterismIcon
