import { type SVGProps, useId } from 'react'

export interface HeartHandshakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A warm handshake: the hands clasped in the heart are squeezed, and it fills up with love until they are drawn in
// white on it; two firm shakes, each one a heartbeat, and it lets go.
const css = `
.la-heart-handshake .la-heart-handshake__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-handshake .la-heart-handshake__heart { will-change: transform; }
.la-heart-handshake .la-heart-handshake__real { will-change: opacity; }
.la-heart-handshake .la-heart-handshake__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart-handshake .la-heart-handshake__fx-lined { opacity: 0; }
.la-heart-handshake:hover .la-heart-handshake__heart, .la-heart-handshake.la-on .la-heart-handshake__heart { animation: la-heart-handshake-beat 1.2s both; }
.la-heart-handshake:hover .la-heart-handshake__fx-love, .la-heart-handshake.la-on .la-heart-handshake__fx-love { animation: la-heart-handshake-love 1.2s both; }
.la-heart-handshake:hover .la-heart-handshake__fx-lined, .la-heart-handshake.la-on .la-heart-handshake__fx-lined { animation: la-heart-handshake-lined-show 1.2s both; }
.la-heart-handshake:hover .la-heart-handshake__real, .la-heart-handshake.la-on .la-heart-handshake__real { animation: la-heart-handshake-real-hide 1.2s both; }
@keyframes la-heart-handshake-beat {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  1.67% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: scale(0.92); stroke-width: 2.1px; animation-timing-function: linear; }
  15% { transform: scale(0.92); stroke-width: 2.1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.17% { transform: translate(0px, -1.2px); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: translate(0px, 2px) scale(.96); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.17% { transform: translate(0px, -1.2px); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.83% { transform: translate(0px, 2px) scale(.96); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-handshake-love {
  0% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: linear; }
  5.83% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.83% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: linear; }
  68.33% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: translate(0px, 21px); opacity: 1; }
}
@keyframes la-heart-handshake-lined-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  94.17%, 100% { opacity: 0; }
}
@keyframes la-heart-handshake-real-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  94.17%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-handshake .la-heart-handshake__heart, .la-heart-handshake .la-heart-handshake__fx-love, .la-heart-handshake .la-heart-handshake__fx-lined, .la-heart-handshake .la-heart-handshake__real { animation: none !important; } }
`

export function HeartHandshakeIcon({ size = 24, animate, className, ...props }: HeartHandshakeIconProps) {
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
      className={`la-heart-handshake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-handshake-inside-${uid}`}>
          <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0" />
        </clipPath>
        <clipPath id={`la-heart-handshake-level-${uid}`}>
          <path className="la-heart-handshake__fx-love" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
        </clipPath>
        <mask id={`la-heart-handshake-lines-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g clipPath={`url(#la-heart-handshake-level-${uid})`}>
            <path stroke="#000" d="M19.2 11.372 17.533 9.704a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l1.35-1.32M12.9 16.9l-1.5-1.5M15.9 13.9l-1.5-1.5" />
          </g>
        </mask>
      </defs>
      <g className="la-heart-handshake__heart">
        <g mask={`url(#la-heart-handshake-lines-${uid})`}>
          <g clipPath={`url(#la-heart-handshake-inside-${uid})`}>
            <path className="la-heart-handshake__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
          <path className="la-heart-handshake__fx-lined" d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
        </g>
        <path className="la-heart-handshake__real" d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </g>
    </svg>
  )
}

export default HeartHandshakeIcon
