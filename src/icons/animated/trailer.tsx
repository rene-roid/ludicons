import { useId } from 'react'
import type { SVGProps } from 'react'

export interface TrailerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Precious cargo: a giraffe travels in the trailer: its long neck shoots up out of the roof, it chews twice, looking ahead down
// the road, and ducks back in. The trailer dips on its axle as it stands up and as it sits down.
const css = `
.la-trailer { overflow: visible; }
.la-trailer .la-trailer__fx-giraffe { opacity: 0; }
.la-trailer .la-trailer__jaw { transform-box: view-box; transform-origin: 12.4px -2px; }
.la-trailer:hover .la-trailer__box, .la-trailer.la-on .la-trailer__box { animation: la-trailer-give 1.3s both; }
.la-trailer:hover .la-trailer__neck, .la-trailer.la-on .la-trailer__neck { animation: la-trailer-rise 1.3s both; }
.la-trailer:hover .la-trailer__fx-giraffe, .la-trailer.la-on .la-trailer__fx-giraffe { animation: la-trailer-giraffe-on 1.3s both; }
.la-trailer:hover .la-trailer__jaw, .la-trailer.la-on .la-trailer__jaw { animation: la-trailer-chew 1.3s both; }
@keyframes la-trailer-give {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  14% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 72% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  80% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-trailer-rise {
  0%, 5% { transform: translate(-1.5px, 10px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  24%, 66% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { transform: translate(-1.5px, 10px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-trailer-giraffe-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  78% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-trailer-chew {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-trailer .la-trailer__box, .la-trailer .la-trailer__neck, .la-trailer .la-trailer__fx-giraffe, .la-trailer .la-trailer__jaw { animation: none !important; } }
`

export function TrailerIcon({ size = 24, animate, className, ...props }: TrailerIconProps) {
  const id = `la-trailer-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-trailer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-roof`}><path d="M-6-12h36V6H-6z" /></clipPath>
      </defs>
      <g className="la-trailer__box">
        <path d="M10 11.341V10" />
        <path d="M14 13v-3" />
        <path d="M18 17V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
        <path d="M22 15v1a1 1 0 0 1-1 1H10" />
        <path d="M6 11.341V10" />
      </g>
      <circle cx="8" cy="17" r="2" />
      <g clipPath={`url(#${id}-roof)`}>
        <g className="la-trailer__neck">
          <path className="la-trailer__fx-giraffe" d="M10 8 11.8-1.6" strokeWidth={2.8} />
          <g className="la-trailer__jaw">
            <path className="la-trailer__fx-giraffe" d="M12.2-2.2 15.8-.9" strokeWidth={3} />
            <path className="la-trailer__fx-giraffe" d="m11.6-3-.5-2.4M13.4-3l.1-2.2" strokeWidth={1.4} />
            <path className="la-trailer__fx-giraffe" d="M10.6-2.6 8.6-3" strokeWidth={1.4} />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TrailerIcon
