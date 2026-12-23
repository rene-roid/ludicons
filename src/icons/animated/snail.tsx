import { useId, type SVGProps } from 'react'

export interface SnailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Startled, the snail reels itself in: head, feelers and foot are wound into the shell while the spiral turns like a winch.
// Only the shell is left; its head pops out of the top to see if the coast is clear, ducks, and it unwinds back out.
const css = `
.la-snail .la-snail__body, .la-snail .la-snail__spiral { transform-box: view-box; transform-origin: 10px 13px; }
.la-snail .la-snail__fx-peek { opacity: 0; }
.la-snail:hover .la-snail__body, .la-snail.la-on .la-snail__body { animation: la-snail-body 1.3s both; }
.la-snail:hover .la-snail__spiral, .la-snail.la-on .la-snail__spiral { animation: la-snail-spiral 1.3s both; }
.la-snail:hover .la-snail__fx-peek, .la-snail.la-on .la-snail__fx-peek { animation: la-snail-fx-peek 1.3s both; }
@keyframes la-snail-body {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 64% { transform: scale(.46); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-snail-spiral {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 64% { transform: rotate(-360deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-snail-fx-peek {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  61.1%, 100% { opacity: 0; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-snail .la-snail__body, .la-snail .la-snail__spiral, .la-snail .la-snail__fx-peek { animation: none !important; } }
`

export function SnailIcon({ size = 24, animate, className, ...props }: SnailIconProps) {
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
      className={`la-snail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-snail-shell-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle cx="10" cy="13" r="8" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-snail-shell-${id})`}>
        <g className="la-snail__body">
          <path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6" />
          <path d="m18 3 1.1 2.2" />
          <path d="m22 3-1.1 2.2" />
        </g>
        {/* the head popping out of the top of the shell */}
        <g transform="rotate(47 10 13)">
          <path className="la-snail__fx-peek" d="M8 9V2.2a2 2 0 1 1 4 0V9M7.9-2 9 .4M12.1-2 11 .4" />
        </g>
      </g>
      <path className="la-snail__spiral" d="M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0" />
      <circle cx="10" cy="13" r="8" />
    </svg>
  )
}

export default SnailIcon
