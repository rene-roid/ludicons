import type { SVGProps } from 'react'

export interface TextWrapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The line really wraps: it is pulled back to a short arrow on its own row, then runs out to the right, swings round the
// bend onto the next row and pushes the wrapped word out to the margin.
const css = `
.la-text-wrap .la-text-wrap__head { transform-box: view-box; transform-origin: 13px 19px; }
.la-text-wrap:hover .la-text-wrap__head, .la-text-wrap.la-on .la-text-wrap__head { animation: la-text-wrap-head 1.15s both; }
.la-text-wrap:hover .la-text-wrap__run, .la-text-wrap.la-on .la-text-wrap__run { animation: la-text-wrap-run 1.15s both; }
.la-text-wrap:hover .la-text-wrap__word, .la-text-wrap.la-on .la-text-wrap__word { animation: la-text-wrap-word 1.15s both; }
@keyframes la-text-wrap-head {
  0% { transform: none; animation-timing-function: linear; }
  2% { transform: translate(0.17px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  4% { transform: translate(0.734px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  6% { transform: translate(1.79px, 0px) rotate(-0.229deg) scale(1); animation-timing-function: linear; }
  8% { transform: translate(3.444px, 0px) rotate(-10.272deg) scale(1); animation-timing-function: linear; }
  10% { transform: translate(5.739px, -0.227px) rotate(-45.289deg) scale(0.96); animation-timing-function: linear; }
  12% { transform: translate(7.76px, -2.225px) rotate(-93.194deg) scale(0.8); animation-timing-function: linear; }
  14% { transform: translate(7.483px, -5.331px) rotate(-146.099deg) scale(1); animation-timing-function: linear; }
  16% { transform: translate(4.962px, -6.969px) rotate(-179.416deg) scale(1); animation-timing-function: linear; }
  18% { transform: translate(2.288px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  20% { transform: translate(0.145px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  22% { transform: translate(-1.496px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  24% { transform: translate(-2.704px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  26% { transform: translate(-3.553px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  28% { transform: translate(-4.104px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  30% { transform: translate(-4.407px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  32%, 42% { transform: translate(-4.5px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  44.125% { transform: translate(-4.39px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  46.25% { transform: translate(-4.038px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  48.375% { transform: translate(-3.41px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  50.5% { transform: translate(-2.465px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  52.625% { transform: translate(-1.161px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  54.75% { transform: translate(0.544px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  56.875% { transform: translate(2.672px, -7px) rotate(-180deg) scale(1); animation-timing-function: linear; }
  59% { transform: translate(5.199px, -6.929px) rotate(-178.65deg) scale(1); animation-timing-function: linear; }
  61.125% { transform: translate(7.467px, -5.357px) rotate(-146.604deg) scale(1); animation-timing-function: linear; }
  63.25% { transform: translate(7.864px, -2.534px) rotate(-98.538deg) scale(0.84); animation-timing-function: linear; }
  65.375% { transform: translate(6.182px, -0.431px) rotate(-53.277deg) scale(0.88); animation-timing-function: linear; }
  67.5% { transform: translate(3.905px, 0px) rotate(-15.759deg) scale(1); animation-timing-function: linear; }
  69.625% { transform: translate(2.109px, 0px) rotate(-1.01deg) scale(1); animation-timing-function: linear; }
  71.75% { transform: translate(0.891px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  73.875% { transform: translate(0.211px, 0px) rotate(0deg) scale(1); animation-timing-function: linear; }
  76%, 100% { transform: none; animation-timing-function: linear; }
}
@keyframes la-text-wrap-run {
  0% { stroke-dasharray: 1.06 3; animation-timing-function: linear; }
  2% { stroke-dasharray: 0.994 3; animation-timing-function: linear; }
  4% { stroke-dasharray: 0.976 3; animation-timing-function: linear; }
  6% { stroke-dasharray: 0.94 3; animation-timing-function: linear; }
  8% { stroke-dasharray: 0.885 3; animation-timing-function: linear; }
  10% { stroke-dasharray: 0.808 3; animation-timing-function: linear; }
  12% { stroke-dasharray: 0.71 3; animation-timing-function: linear; }
  14% { stroke-dasharray: 0.602 3; animation-timing-function: linear; }
  16% { stroke-dasharray: 0.499 3; animation-timing-function: linear; }
  18% { stroke-dasharray: 0.41 3; animation-timing-function: linear; }
  20% { stroke-dasharray: 0.338 3; animation-timing-function: linear; }
  22% { stroke-dasharray: 0.284 3; animation-timing-function: linear; }
  24% { stroke-dasharray: 0.243 3; animation-timing-function: linear; }
  26% { stroke-dasharray: 0.215 3; animation-timing-function: linear; }
  28% { stroke-dasharray: 0.197 3; animation-timing-function: linear; }
  30% { stroke-dasharray: 0.186 3; animation-timing-function: linear; }
  32%, 42% { stroke-dasharray: 0.183 3; animation-timing-function: linear; }
  44.125% { stroke-dasharray: 0.187 3; animation-timing-function: linear; }
  46.25% { stroke-dasharray: 0.199 3; animation-timing-function: linear; }
  48.375% { stroke-dasharray: 0.22 3; animation-timing-function: linear; }
  50.5% { stroke-dasharray: 0.251 3; animation-timing-function: linear; }
  52.625% { stroke-dasharray: 0.295 3; animation-timing-function: linear; }
  54.75% { stroke-dasharray: 0.352 3; animation-timing-function: linear; }
  56.875% { stroke-dasharray: 0.422 3; animation-timing-function: linear; }
  59% { stroke-dasharray: 0.507 3; animation-timing-function: linear; }
  61.125% { stroke-dasharray: 0.601 3; animation-timing-function: linear; }
  63.25% { stroke-dasharray: 0.699 3; animation-timing-function: linear; }
  65.375% { stroke-dasharray: 0.791 3; animation-timing-function: linear; }
  67.5% { stroke-dasharray: 0.87 3; animation-timing-function: linear; }
  69.625% { stroke-dasharray: 0.93 3; animation-timing-function: linear; }
  71.75% { stroke-dasharray: 0.97 3; animation-timing-function: linear; }
  73.875% { stroke-dasharray: 0.993 3; animation-timing-function: linear; }
  76%, 100% { stroke-dasharray: 1.06 3; animation-timing-function: linear; }
}
@keyframes la-text-wrap-word {
  0% { opacity: 1; stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.96; animation-timing-function: linear; }
  14.1%, 71.9% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.96; animation-timing-function: linear; }
  72% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.96; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-wrap .la-text-wrap__head, .la-text-wrap .la-text-wrap__run, .la-text-wrap .la-text-wrap__word { animation: none !important; } }
`

export function TextWrapIcon({ size = 24, animate, className, ...props }: TextWrapIconProps) {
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
      className={`la-text-wrap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-wrap__head" d="m16 16-3 3 3 3" />
      <path className="la-text-wrap__run" pathLength={1} d="M3 12h14.5a1 1 0 0 1 0 7H13" />
      <path className="la-text-wrap__word" pathLength={1} d="M3 19h6" />
      <path d="M3 5h18" />
    </svg>
  )
}

export default TextWrapIcon
