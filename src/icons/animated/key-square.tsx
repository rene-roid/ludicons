import { type SVGProps, useId } from 'react'

export interface KeySquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flick key: the slot on the fob is thumbed back and pulls the blade up behind it; it is let go, the blade shoots
// out again, and the key gives a small kick and glides back.
const css = `
.la-key-square:hover .la-key-square__blade, .la-key-square.la-on .la-key-square__blade { animation: la-key-square-blade 1s both; }
.la-key-square:hover .la-key-square__slot, .la-key-square.la-on .la-key-square__slot { animation: la-key-square-slot 1s both; }
.la-key-square:hover .la-key-square__key, .la-key-square.la-on .la-key-square__key { animation: la-key-square-key 1s both; }
@keyframes la-key-square-blade {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: translate(4.2px, -4.2px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-key-square-slot {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-key-square-key {
  0%, 59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-key-square .la-key-square__blade, .la-key-square .la-key-square__slot, .la-key-square .la-key-square__key { animation: none !important; } }
`

export function KeySquareIcon({ size = 24, animate, className, ...props }: KeySquareIconProps) {
  const id = `la-key-square-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-key-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-key-square__key">
        <g mask={`url(#${id}-behind)`}>
          <path className="la-key-square__blade" d="m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
        </g>
        <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" />
        <path className="la-key-square__slot" d="m14 7 3 3" />
      </g>
    </svg>
  )
}

export default KeySquareIcon
