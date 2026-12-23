import { useId, type SVGProps } from 'react'

export interface PaintbrushVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Too much paint: paint soaks down through the bristles in a wavy front until they are loaded solid, then it runs on
// through and out of the brush, and two fat drops swell under it, one side after the other, fall and splat on the floor.
const css = `
.la-paintbrush-vertical .la-paintbrush-vertical__fx-paint, .la-paintbrush-vertical .la-paintbrush-vertical__fx-right, .la-paintbrush-vertical .la-paintbrush-vertical__fx-left, .la-paintbrush-vertical .la-paintbrush-vertical__fx-right-splat, .la-paintbrush-vertical .la-paintbrush-vertical__fx-left-splat { opacity: 0; }
.la-paintbrush-vertical .la-paintbrush-vertical__fx-right, .la-paintbrush-vertical .la-paintbrush-vertical__fx-left { transform-box: fill-box; transform-origin: 50% 0; }
.la-paintbrush-vertical .la-paintbrush-vertical__fx-right-splat, .la-paintbrush-vertical .la-paintbrush-vertical__fx-left-splat { transform-box: fill-box; transform-origin: 50% 100%; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__fx-paint, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__fx-paint { animation: la-paintbrush-vertical-soak 1.2s both; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__fx-right, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__fx-right { animation: la-paintbrush-vertical-right 1.2s both; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__fx-right-splat, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__fx-right-splat { animation: la-paintbrush-vertical-right-splat 1.2s both; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__fx-left, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__fx-left { animation: la-paintbrush-vertical-left 1.2s both; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__fx-left-splat, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__fx-left-splat { animation: la-paintbrush-vertical-left-splat 1.2s both; }
@keyframes la-paintbrush-vertical-soak {
  0%, 2% { opacity: 0; transform: translate(0, -10.8px); animation-timing-function: steps(1, end); }
  2.1% { opacity: 1; transform: translate(0, -10.8px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  34%, 42% { opacity: 1; transform: translate(-4px, 0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  74% { opacity: 1; transform: translate(-8px, 11.4px); animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; transform: translate(-8px, 11.4px); }
}
@keyframes la-paintbrush-vertical-right {
  0%, 36% { opacity: 0; transform: translateY(-1.5px) scale(.3); animation-timing-function: steps(1, end); }
  36.1% { opacity: 1; transform: translateY(-1.5px) scale(.3); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  58% { opacity: 1; transform: translateY(3.2px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateY(3.2px); }
}
@keyframes la-paintbrush-vertical-right-splat {
  0%, 58% { opacity: 0; transform: scale(.4, 1.3); animation-timing-function: steps(1, end); }
  58.1% { opacity: 1; transform: scale(.4, 1.3); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  64%, 70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-paintbrush-vertical-left {
  0%, 48% { opacity: 0; transform: translateY(-1.5px) scale(.3); animation-timing-function: steps(1, end); }
  48.1% { opacity: 1; transform: translateY(-1.5px) scale(.3); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  59% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  70% { opacity: 1; transform: translateY(3.2px); animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: translateY(3.2px); }
}
@keyframes la-paintbrush-vertical-left-splat {
  0%, 70% { opacity: 0; transform: scale(.4, 1.3); animation-timing-function: steps(1, end); }
  70.1% { opacity: 1; transform: scale(.4, 1.3); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  76%, 82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  92% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-paintbrush-vertical .la-paintbrush-vertical__fx-paint, .la-paintbrush-vertical .la-paintbrush-vertical__fx-right, .la-paintbrush-vertical .la-paintbrush-vertical__fx-right-splat, .la-paintbrush-vertical .la-paintbrush-vertical__fx-left, .la-paintbrush-vertical .la-paintbrush-vertical__fx-left-splat { animation: none !important; } }
`

export function PaintbrushVerticalIcon({ size = 24, animate, className, ...props }: PaintbrushVerticalIconProps) {
  const id = `la-paintbrush-vertical-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-paintbrush-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z" />
        </clipPath>
      </defs>
      {/* the paint: a block with a wavy front and tail that passes down through the bristles */}
      <g clipPath={`url(#${id})`}>
        <path className="la-paintbrush-vertical__fx-paint" d="M6 1q2 2.4 4 0t4 0t4 0t4 0t4 0V13q-2 2.4-4 0t-4 0t-4 0t-4 0t-4 0z" fill="currentColor" stroke="none" />
      </g>
      <path d="M10 2v2" />
      <path d="M14 2v4" />
      <path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z" />
      <path d="M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1" />
      {/* the drops and where they land */}
      <path className="la-paintbrush-vertical__fx-right" d="M18.4 16.6c.5 1.3 1.7 2 1.7 3.3a1.7 1.7 0 0 1-3.4 0c0-1.3 1.2-2 1.7-3.3z" fill="currentColor" stroke="none" />
      <path className="la-paintbrush-vertical__fx-right-splat" d="M16 23a3 2.4 0 0 1 6 0z" fill="currentColor" stroke="none" />
      <path className="la-paintbrush-vertical__fx-left" d="M5.6 16.6c.5 1.3 1.7 2 1.7 3.3a1.7 1.7 0 0 1-3.4 0c0-1.3 1.2-2 1.7-3.3z" fill="currentColor" stroke="none" />
      <path className="la-paintbrush-vertical__fx-left-splat" d="M2 23a3 2.4 0 0 1 6 0z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default PaintbrushVerticalIcon
