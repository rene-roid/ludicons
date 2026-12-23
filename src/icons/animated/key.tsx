import type { SVGProps } from 'react'
import { useId } from 'react'

export interface KeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut to order: the teeth sink back into the shaft and leave a blank key; then they are punched out in one hard hit
// that knocks the key back and throws sparks off the new edge. The teeth are clipped at the shaft they come out of.
const css = `
.la-key .la-key__fx-spark { opacity: 0; }
.la-key:hover .la-key__key, .la-key.la-on .la-key__key { animation: la-key-knock 1s both; }
.la-key:hover .la-key__teeth, .la-key.la-on .la-key__teeth { animation: la-key-cut 1s both; }
.la-key:hover .la-key__fx-spark, .la-key.la-on .la-key__fx-spark { animation: la-key-spark 1s both; }
@keyframes la-key-cut {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 38% { transform: translate(-3.4px, -3.4px); animation-timing-function: cubic-bezier(.7, 0, 1, .6); }
  44%, 100% { transform: none; }
}
@keyframes la-key-knock {
  0%, 24% { transform: none; animation-timing-function: ease-in-out; }
  36%, 38% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.7, 0, 1, .6); }
  44%, 56% { transform: translate(-.9px, -.9px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-key-spark {
  0%, 43.9% { opacity: 0; stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  56% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: -.35; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  72% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: .6 2; stroke-dashoffset: -.96; }
}
@media (prefers-reduced-motion: reduce) { .la-key .la-key__key, .la-key .la-key__teeth, .la-key .la-key__fx-spark { animation: none !important; } }
`

export function KeyIcon({ size = 24, animate, className, ...props }: KeyIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-key-below`}>
          <path d="M-2 25 25-2v28H-2z" />
        </clipPath>
      </defs>
      <g className="la-key__key">
        <g clipPath={`url(#${id}-key-below)`}>
          <path className="la-key__teeth" d="m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19" />
        </g>
        <path d="m2 21 9.6-9.6" />
        <circle cx="15.5" cy="7.5" r="5.5" />
      </g>
      <path className="la-key__fx-spark" pathLength={1} d="M13 16.6 20.5 16.1" />
      <path className="la-key__fx-spark" pathLength={1} d="M13 19.5 20 21.4" />
      <path className="la-key__fx-spark" pathLength={1} d="M6 12.2 5.4 5.5" />
      <path className="la-key__fx-spark" pathLength={1} d="M3.2 13.6 1.4 9.4" />
    </svg>
  )
}

export default KeyIcon
