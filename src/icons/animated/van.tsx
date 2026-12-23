import type { SVGProps } from 'react'

export interface VanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off on holiday: a suitcase is dropped on the roof and the van sinks on its springs, then it pulls away nose up
// and the suitcase slides off the back.
const css = `
.la-van { overflow: visible; }
.la-van__body { transform-box: view-box; transform-origin: 7px 20px; }
.la-van__fx-case { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-van:hover .la-van__body, .la-van.la-on .la-van__body { animation: la-van-ride 1.2s both; }
.la-van:hover .la-van__fx-case, .la-van.la-on .la-van__fx-case { animation: la-van-case 1.2s both; }
@keyframes la-van-ride {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  26%, 34% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 60% { transform: translateX(1px) rotate(-8deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-van-case {
  0% { opacity: 0; transform: translateY(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { opacity: 1; }
  18% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  26%, 36% { opacity: 1; transform: translateY(1.3px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  52% { opacity: 1; transform: translate(-6.5px, 1.6px) rotate(-12deg); animation-timing-function: linear; }
  66% { opacity: 1; transform: translate(-12.5px, 7px) rotate(-75deg); }
  72%, 100% { opacity: 0; transform: translate(-14px, 10px) rotate(-100deg); }
}
@media (prefers-reduced-motion: reduce) { .la-van .la-van__body, .la-van .la-van__fx-case { animation: none !important; } }
`

export function VanIcon({ size = 24, animate, className, ...props }: VanIconProps) {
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
      className={`la-van${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-van__body">
        <path d="M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3" />
        <path d="M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2" />
        <path d="M9 18h5" />
      </g>
      <circle cx="16" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
      {/* the suitcase: only exists between landing on the roof and falling off the back */}
      <rect className="la-van__fx-case" x="6" y="1" width="6.5" height="4" rx=".8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default VanIcon
