import type { SVGProps } from 'react'

export interface HeartHandshakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A warm handshake: the clasped hands are pumped up and down twice, and each pump is a heartbeat. The heart swells as
// the hands go up and is squeezed tight as they come down.
const css = `
.la-heart-handshake .la-heart-handshake__heart { transform-box: view-box; transform-origin: 12px 12.5px; will-change: transform; }
.la-heart-handshake:hover .la-heart-handshake__heart, .la-heart-handshake.la-on .la-heart-handshake__heart { animation: la-heart-handshake-shake 1.1s both; }
@keyframes la-heart-handshake-shake {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  15%, 17% { transform: translateY(-.8px) rotate(6deg) scale(1.05); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  30%, 33% { transform: translateY(3px) rotate(-9deg) scale(.82); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  47%, 49% { transform: translateY(-.8px) rotate(6deg) scale(1.05); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  61%, 66% { transform: translateY(3px) rotate(-9deg) scale(.82); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-handshake .la-heart-handshake__heart { animation: none !important; } }
`

export function HeartHandshakeIcon({ size = 24, animate, className, ...props }: HeartHandshakeIconProps) {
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
      <g className="la-heart-handshake__heart">
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </g>
    </svg>
  )
}

export default HeartHandshakeIcon
