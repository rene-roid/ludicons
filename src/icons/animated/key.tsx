import { type SVGProps, useId } from 'react'

export interface KeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The blade of the key slides up behind its head, teeth and all, and shoots out again with a small kick, like key-
// square and key-round; then the key glides back.
const css = `
.la-key:hover .la-key__blade, .la-key.la-on .la-key__blade { animation: la-key-blade 1s both; }
.la-key:hover .la-key__key, .la-key.la-on .la-key__key { animation: la-key-key 1s both; }
@keyframes la-key-blade {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: translate(4px, -4px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-key-key {
  0%, 59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-key .la-key__blade, .la-key .la-key__key { animation: none !important; } }
`

export function KeyIcon({ size = 24, animate, className, ...props }: KeyIconProps) {
  const id = `la-key-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle cx="15.5" cy="7.5" r="5.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-key__key">
        <g mask={`url(#${id}-behind)`}>
          <g className="la-key__blade">
            <path d="m2 21 9.6-9.6" />
            <path d="m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19" />
          </g>
        </g>
        <circle cx="15.5" cy="7.5" r="5.5" />
      </g>
    </svg>
  )
}

export default KeyIcon
