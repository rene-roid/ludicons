import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No smoking: the bar slides back out of the sign, and somebody lights a cigarette in it; smoke has just begun to
// curl up when the bar slams back down through it, knocks the glowing end off, and the whole sign jolts.
const css = `
.la-ban .la-ban__fx-gap, .la-ban .la-ban__fx-cig, .la-ban .la-ban__fx-ember, .la-ban .la-ban__fx-smoke { opacity: 0; }
.la-ban .la-ban__fx-cig { transform-box: view-box; transform-origin: 6px 14.500px; }
.la-ban .la-ban__fx-ember { transform-box: view-box; transform-origin: 16.500px 14.500px; }
.la-ban:hover .la-ban__sign, .la-ban.la-on .la-ban__sign { animation: la-ban-sign 1200ms both; }
.la-ban:hover .la-ban__slash, .la-ban.la-on .la-ban__slash { animation: la-ban-slash 1200ms both; }
.la-ban:hover .la-ban__fx-gap, .la-ban.la-on .la-ban__fx-gap { animation: la-ban-fx-gap 1200ms both; }
.la-ban:hover .la-ban__fx-cig, .la-ban.la-on .la-ban__fx-cig { animation: la-ban-fx-cig 1200ms both; }
.la-ban:hover .la-ban__fx-ember, .la-ban.la-on .la-ban__fx-ember { animation: la-ban-fx-ember 1200ms both; }
.la-ban:hover .la-ban__fx-smoke, .la-ban.la-on .la-ban__fx-smoke { animation: la-ban-fx-smoke 1200ms both; }
@keyframes la-ban-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  46.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.83% { transform: translate(0.8px, 0.8px); animation-timing-function: steps(1, end); }
  57.5% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-ban-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  41.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-ban-fx-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  45.42% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-ban-fx-cig {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(0.3, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 0; transform: translate(0, 2.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 2.5px); }
}
@keyframes la-ban-fx-ember {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  17.5% { opacity: 1; transform: scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translate(1px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65% { opacity: 1; transform: translate(1.6px, 3px) rotate(60deg) scale(0.6); animation-timing-function: steps(1, end); }
  65.08% { opacity: 0; transform: translate(1.6px, 3px) rotate(60deg) scale(0.6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(1.6px, 3px) rotate(60deg) scale(0.6); }
}
@keyframes la-ban-fx-smoke {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: ease-out; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45.42% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ban .la-ban__sign, .la-ban .la-ban__slash, .la-ban .la-ban__fx-gap, .la-ban .la-ban__fx-cig, .la-ban .la-ban__fx-ember, .la-ban .la-ban__fx-smoke { animation: none !important; } }
`

export function BanIcon({ size = 24, animate, className, ...props }: BanIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-ban-cut-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><path className="la-ban__fx-gap" stroke="#000" strokeWidth={5} d="m2 2 20 20" /></mask>
      </defs>
      <g className="la-ban__sign">
        <circle cx="12" cy="12" r="10" />
        <path className="la-ban__slash" pathLength={1} d="M4.929 4.929 19.07 19.071" />
        <g mask={`url(#la-ban-cut-${id})`}><path className="la-ban__fx-cig" fill="currentColor" stroke="none" d="M6 13.2h8.2v2.6H6a.8.8 0 0 1-.8-.8v-1a.8.8 0 0 1 .8-.8z" /></g>
        <path className="la-ban__fx-ember" fill="currentColor" stroke="none" d="M15.2 13.2h2a.8.8 0 0 1 .8.8v1a.8.8 0 0 1-.8.8h-2z" />
        <path className="la-ban__fx-smoke" pathLength={1} strokeWidth={1.7} d="M16.3 11c.3-1.9-2-2.3-1.9-4 .1-1 .8-1.3.9-2.1" />
      </g>
    </svg>
  )
}

export default BanIcon
