import { type SVGProps, useId } from 'react'

export interface SquareEqualIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made equal: the top bar runs out long and the bottom one draws in short, plainly not the same; then the piece that
// is too much breaks off the long one and drops onto the end of the short one. It fits, and the whole sign lights up
// solid: equal. The light opens from the middle and is gone.
const css = `
.la-square-equal .la-square-equal__fx-pair, .la-square-equal .la-square-equal__fx-piece, .la-square-equal .la-square-equal__fx-lit, .la-square-equal .la-square-equal__fx-after { opacity: 0; }
.la-square-equal .la-square-equal__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-equal:hover .la-square-equal__bars, .la-square-equal.la-on .la-square-equal__bars { animation: la-square-equal-bars 1.2s steps(1, end) both; }
.la-square-equal:hover .la-square-equal__top, .la-square-equal.la-on .la-square-equal__top { animation: la-square-equal-top 1.2s both; }
.la-square-equal:hover .la-square-equal__low, .la-square-equal.la-on .la-square-equal__low { animation: la-square-equal-low 1.2s both; }
.la-square-equal:hover .la-square-equal__hole, .la-square-equal.la-on .la-square-equal__hole { animation: la-square-equal-hole 1.2s both; }
.la-square-equal:hover .la-square-equal__fx-pair, .la-square-equal.la-on .la-square-equal__fx-pair { animation: la-square-equal-pair 1.2s steps(1, end) both; }
.la-square-equal:hover .la-square-equal__fx-piece, .la-square-equal.la-on .la-square-equal__fx-piece { animation: la-square-equal-piece 1.2s both; }
.la-square-equal:hover .la-square-equal__fx-lit, .la-square-equal.la-on .la-square-equal__fx-lit { animation: la-square-equal-lit 1.2s steps(1, end) both; }
.la-square-equal:hover .la-square-equal__fx-after, .la-square-equal.la-on .la-square-equal__fx-after { animation: la-square-equal-lit 1.2s steps(1, end) both; }
@keyframes la-square-equal-bars {
  0% { opacity: 0; }
  94.17% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-square-equal-pair {
  0% { opacity: 1; }
  55% { opacity: 0; }
}
@keyframes la-square-equal-top {
  0% { stroke-dasharray: 10 30; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 12.6 30; transform: translate(-1.3px, 0px); }
  35.83% { stroke-dasharray: 12.6 30; transform: translate(-1.3px, 0px); animation-timing-function: steps(1, end); }
  35.92% { stroke-dasharray: 7 30; transform: translate(-1.3px, 0px); }
  50% { stroke-dasharray: 7 30; transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { stroke-dasharray: 10 30; transform: translate(-1.3px, 0px); }
  63.33% { stroke-dasharray: 10 30; transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { stroke-dasharray: 10 30; transform: none; }
  100% { stroke-dasharray: 10 30; transform: none; }
}
@keyframes la-square-equal-low {
  0% { stroke-dasharray: 10 30; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { stroke-dasharray: 4.4 30; transform: translate(-1.3px, 0px); }
  51.67% { stroke-dasharray: 4.4 30; transform: translate(-1.3px, 0px); animation-timing-function: steps(1, end); }
  51.75% { stroke-dasharray: 10 30; transform: translate(-1.3px, 0px); }
  63.33% { stroke-dasharray: 10 30; transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { stroke-dasharray: 10 30; transform: none; }
  100% { stroke-dasharray: 10 30; transform: none; }
}
@keyframes la-square-equal-piece {
  0% { opacity: 0; transform: none; }
  35.75% { opacity: 0; transform: none; }
  35.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  51.67% { opacity: 1; transform: translate(-2.6px, 4px); animation-timing-function: steps(1, end); }
  51.75% { opacity: 0; transform: translate(-2.6px, 4px); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-equal-lit {
  0% { opacity: 0; }
  55% { opacity: 1; }
  94.17% { opacity: 0; }
}
@keyframes la-square-equal-hole {
  0% { transform: scale(0); }
  80% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  94.17% { transform: scale(1); animation-timing-function: steps(1, end); }
  94.25% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-equal .la-square-equal__bars, .la-square-equal .la-square-equal__top, .la-square-equal .la-square-equal__low, .la-square-equal .la-square-equal__hole, .la-square-equal .la-square-equal__fx-pair, .la-square-equal .la-square-equal__fx-piece, .la-square-equal .la-square-equal__fx-lit, .la-square-equal .la-square-equal__fx-after { animation: none !important; } }
`

export function SquareEqualIcon({ size = 24, animate, className, ...props }: SquareEqualIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const signId = `la-square-equal-sign-${uid}`
  const openId = `la-square-equal-open-${uid}`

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
      className={`la-square-equal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the lit sign: a solid square less its two bars, and less the hole that opens in it at the end */}
        <mask id={signId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-square-equal__top" stroke="#000" d="M7 10h16" />
          <path className="la-square-equal__low" stroke="#000" d="M7 14h16" />
          <rect className="la-square-equal__hole" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
        </mask>
        <clipPath id={openId}>
          <rect className="la-square-equal__hole" x="3.5" y="3.5" width="17" height="17" rx="1.5" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-equal__bars">
        <path d="M7 10h10" />
        <path d="M7 14h10" />
      </g>
      <g className="la-square-equal__fx-pair">
        <g className="la-square-equal__top">
          <path className="la-square-equal__fx-pair-top" d="M7 10h16" />
        </g>
        <g className="la-square-equal__low">
          <path className="la-square-equal__fx-pair-low" d="M7 14h16" />
        </g>
      </g>
      <path className="la-square-equal__fx-piece" d="M15.7 10h2.6" />
      <g mask={`url(#${signId})`}>
        <rect className="la-square-equal__fx-lit" x="3" y="3" width="18" height="18" rx="2" fill="currentColor" stroke="none" />
      </g>
      <g clipPath={`url(#${openId})`}>
        <path className="la-square-equal__fx-after" d="M7 10h10M7 14h10" />
      </g>
    </svg>
  )
}

export default SquareEqualIcon
