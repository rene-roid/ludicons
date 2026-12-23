import { type SVGProps, useId } from 'react'

export interface LocateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Where am I? The dial turns one way and the other, hunting for a fix, swings home and its four marks jab in: locked on,
// and a solid map pin drops into the middle of the ring. Then it is lifted out again.
const css = `
.la-locate .la-locate__w { --x: 1; --y: 0; }
.la-locate .la-locate__e { --x: -1; --y: 0; }
.la-locate .la-locate__n { --x: 0; --y: 1; }
.la-locate .la-locate__s { --x: 0; --y: -1; }
.la-locate .la-locate__dial { transform-box: view-box; transform-origin: 12px 12px; }
.la-locate .la-locate__fx-pin { opacity: 0; }
.la-locate:hover .la-locate__dial, .la-locate.la-on .la-locate__dial { animation: la-locate-dial 1.2s both; }
.la-locate:hover .la-locate__tick, .la-locate.la-on .la-locate__tick { animation: la-locate-tick 1.2s both; }
.la-locate:hover .la-locate__fx-pin, .la-locate.la-on .la-locate__fx-pin { animation: la-locate-pin 1.2s both; }
@keyframes la-locate-dial {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-50deg); animation-timing-function: ease-in-out; }
  27.5% { transform: rotate(45deg); animation-timing-function: ease-in-out; }
  37.5% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-locate-tick {
  0% { transform: none; animation-timing-function: linear; }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: linear; }
  45% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-locate-pin {
  0% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: translateY(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  90.92% { opacity: 0; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-12px); }
}
@media (prefers-reduced-motion: reduce) { .la-locate .la-locate__dial, .la-locate .la-locate__tick, .la-locate .la-locate__fx-pin { animation: none !important; } }
`

export function LocateIcon({ size = 24, animate, className, ...props }: LocateIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ringId = `la-locate-ring-${uid}`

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
      className={`la-locate${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={ringId}>
          <circle cx="12" cy="12" r="6.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${ringId})`}>
        <path className="la-locate__fx-pin" fillRule="evenodd" fill="currentColor" stroke="none" d="M12 16.8c-1.5-1.8-3.3-3.9-3.3-6.2a3.3 3.3 0 0 1 6.6 0c0 2.3-1.8 4.4-3.3 6.2zM10.75 10.6a1.25 1.25 0 0 0 2.5 0 1.25 1.25 0 0 0-2.5 0z" />
      </g>
      <g className="la-locate__dial">
        <line className="la-locate__tick la-locate__w" x1="2" x2="5" y1="12" y2="12" />
        <line className="la-locate__tick la-locate__e" x1="19" x2="22" y1="12" y2="12" />
        <line className="la-locate__tick la-locate__n" x1="12" x2="12" y1="2" y2="5" />
        <line className="la-locate__tick la-locate__s" x1="12" x2="12" y1="19" y2="22" />
        <circle cx="12" cy="12" r="7" />
      </g>
    </svg>
  )
}

export default LocateIcon
