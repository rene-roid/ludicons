import { type SVGProps, useId } from 'react'

export interface SquareXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crossed out: one stroke of the X is drawn back and strikes down across the box, and that half of it goes black; the
// other one is drawn back and strikes, and the other half goes black too, leaving the X standing in white. Then the
// ink clears from the middle (square-check, -plus and -minus end the same way).
const css = `
.la-square-x .la-square-x__sign, .la-square-x .la-square-x__fx-hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-x .la-square-x__fx-ink-one, .la-square-x .la-square-x__fx-ink-two { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-square-x .la-square-x__fx-hole { transform: scale(0); }
.la-square-x .la-square-x__fx-cut { opacity: 0; }
.la-square-x:hover .la-square-x__button, .la-square-x.la-on .la-square-x__button { animation: la-square-x-button 1.25s both; }
.la-square-x:hover .la-square-x__sign, .la-square-x.la-on .la-square-x__sign { animation: la-square-x-sign 1.25s both; }
.la-square-x:hover .la-square-x__first, .la-square-x.la-on .la-square-x__first { animation: la-square-x-first 1.25s both; }
.la-square-x:hover .la-square-x__second, .la-square-x.la-on .la-square-x__second { animation: la-square-x-second 1.25s both; }
.la-square-x:hover .la-square-x__fx-cut, .la-square-x.la-on .la-square-x__fx-cut { animation: la-square-x-show-cut 1.25s both; }
.la-square-x:hover .la-square-x__fx-ink-one, .la-square-x.la-on .la-square-x__fx-ink-one { animation: la-square-x-show-ink-one 1.25s both; }
.la-square-x:hover .la-square-x__fx-ink-two, .la-square-x.la-on .la-square-x__fx-ink-two { animation: la-square-x-show-ink-two 1.25s both; }
.la-square-x:hover .la-square-x__fx-hole, .la-square-x.la-on .la-square-x__fx-hole { animation: la-square-x-show-hole 1.25s both; }
@keyframes la-square-x-button {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20.4%, 26.4% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4% { transform: none; animation-timing-function: steps(1, end); }
  46%, 52% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.6%, 100% { transform: none; }
}
@keyframes la-square-x-sign {
  0%, 47.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 71.2% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.8%, 100% { transform: none; }
}
@keyframes la-square-x-first {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.4%, 14.8% { transform: translate(1.7px, -1.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.4%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-x-second {
  0%, 26.4% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 40.4% { transform: translate(-1.7px, -1.7px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-x-show-cut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; }
}
@keyframes la-square-x-show-ink-one {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-x-show-ink-two {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  45.6% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-x-show-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  71.2% { transform: scale(.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6% { transform: none; animation-timing-function: steps(1, end); }
  91.2%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-x .la-square-x__button, .la-square-x .la-square-x__sign, .la-square-x .la-square-x__first, .la-square-x .la-square-x__second, .la-square-x .la-square-x__fx-cut, .la-square-x .la-square-x__fx-ink-one, .la-square-x .la-square-x__fx-ink-two, .la-square-x .la-square-x__fx-hole { animation: none !important; } }
`

export function SquareXIcon({ size = 24, animate, className, ...props }: SquareXIconProps) {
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
      className={`la-square-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-x-in-${uid}`}>
          <rect  x="2" y="2" width="20" height="20" rx="3" stroke="none" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-square-x-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g transform="rotate(-45 12 12)" fill="#000" stroke="none">
            <path className="la-square-x__fx-ink-one" d="M-6 12.6h36v16H-6z" />
            <path className="la-square-x__fx-ink-two" d="M-6 12.8h36V-4H-6z" />
          </g>
          <rect className="la-square-x__fx-hole" fill="#fff" x="2" y="2" width="20" height="20" rx="3" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-square-x-wet-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <rect className="la-square-x__fx-hole" fill="#000" x="2" y="2" width="20" height="20" rx="3" stroke="none" />
          <g className="la-square-x__sign" stroke="#000">
            <g className="la-square-x__fx-cut">
              <path className="la-square-x__first" pathLength={1} d="m15 9-6 6" />
            </g>
            <path className="la-square-x__second" pathLength={1} d="m9 9 6 6" />
          </g>
        </mask>
      </defs>
      <g className="la-square-x__button">
        <g mask={`url(#la-square-x-dry-${uid})`}>
          <g className="la-square-x__sign">
            <path className="la-square-x__first" pathLength={1} d="m15 9-6 6" />
            <path className="la-square-x__second" pathLength={1} d="m9 9 6 6" />
          </g>
        </g>
        <g mask={`url(#la-square-x-wet-${uid})`}>
          <g clipPath={`url(#la-square-x-in-${uid})`}>
            <g transform="rotate(-45 12 12)" fill="currentColor" stroke="none">
              <path className="la-square-x__fx-ink-one" d="M-6 12h36v16H-6z" />
              <path className="la-square-x__fx-ink-two" d="M-6 12.3h36V-4H-6z" />
            </g>
          </g>
        </g>
        <rect  width="18" height="18" x="3" y="3" rx="2" ry="2" />
      </g>
    </svg>
  )
}

export default SquareXIcon
