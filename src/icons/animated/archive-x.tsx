import { type SVGProps } from 'react'

export interface ArchiveXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck out: the X lifts off the box, tilted, and comes down hard on it; the jolt hops the lid once and it settles
// shut.
const css = `
.la-archive-x { overflow: visible; }
.la-archive-x .la-archive-x__lid { transform-box: fill-box; transform-origin: center; }
.la-archive-x .la-archive-x__x { transform-box: view-box; transform-origin: 12px 14.5px; }
.la-archive-x:hover .la-archive-x__x, .la-archive-x.la-on .la-archive-x__x { animation: la-archive-x-stamp .9s both; }
.la-archive-x:hover .la-archive-x__box, .la-archive-x.la-on .la-archive-x__box { animation: la-archive-x-jolt .9s both; }
.la-archive-x:hover .la-archive-x__lid, .la-archive-x.la-on .la-archive-x__lid { animation: la-archive-x-lid .9s both; }
@keyframes la-archive-x-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 34% { transform: rotate(-24deg) scale(1.45); stroke-width: 1.4px; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  46%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-archive-x-jolt {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  52% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-archive-x-lid {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  60% { transform: translateY(-2.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-archive-x .la-archive-x__x, .la-archive-x .la-archive-x__box, .la-archive-x .la-archive-x__lid { animation: none !important; } }
`

export function ArchiveXIcon({ size = 24, animate, className, ...props }: ArchiveXIconProps) {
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
      className={`la-archive-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-archive-x__box">
        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
        <g className="la-archive-x__x">
          <path d="m9.5 17 5-5" />
          <path d="m9.5 12 5 5" />
        </g>
      </g>
      <rect className="la-archive-x__lid" width="20" height="5" x="2" y="3" rx="1" />
    </svg>
  )
}

export default ArchiveXIcon
