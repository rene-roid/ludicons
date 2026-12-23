import { useId } from 'react'
import type { SVGProps } from 'react'

export interface Disc2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A record under a DJ's hand: the vinyl is laid down black in one sweep round the label, the light on it is
// scratched forward, back and forward again, and then it is let go to spin while the black runs off after itself.
const css = `
.la-disc-2 .la-disc-2__fx-shine { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-2 .la-disc-2__fx-shine { opacity: 0; }
.la-disc-2 .la-disc-2__fx-vinyl { opacity: 0; stroke-linecap: butt; stroke-width: 5; }
.la-disc-2:hover .la-disc-2__fx-vinyl, .la-disc-2.la-on .la-disc-2__fx-vinyl { animation: la-disc-2-vinyl 1.25s both; }
.la-disc-2:hover .la-disc-2__fx-shine, .la-disc-2.la-on .la-disc-2__fx-shine { animation: la-disc-2-shine 1.25s both; }
@keyframes la-disc-2-vinyl {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  20%, 74% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; }
}
@keyframes la-disc-2-shine {
  0%, 12% { opacity: 1; transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { opacity: 1; transform: rotate(70deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42% { opacity: 1; transform: rotate(-50deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { opacity: 1; transform: rotate(70deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96%, 100% { opacity: 1; transform: rotate(430deg); }
}
@media (prefers-reduced-motion: reduce) { .la-disc-2 .la-disc-2__fx-vinyl, .la-disc-2 .la-disc-2__fx-shine { animation: none !important; } }
`

export function Disc2Icon({ size = 24, animate, className, ...props }: Disc2IconProps) {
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
      className={`la-disc-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-disc-2-light-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-disc-2__fx-shine" d="M12.8452 10.1874L15.8036 3.8432A9 9 0 0 1 20.1568 8.1964L13.8126 11.1548zM11.1548 13.8126L8.1964 20.1568A9 9 0 0 1 3.8432 15.8036L10.1874 12.8452z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-disc-2-light-${uid})`}>
        <path className="la-disc-2__fx-vinyl" pathLength={1} d="M12 5a7 7 0 0 1 0 14 7 7 0 0 1 0-14" />
      </g>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 12h.01" />
    </svg>
  )
}

export default Disc2Icon
