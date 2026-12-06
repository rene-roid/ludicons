import type { SVGProps } from 'react'

export interface BottleWineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pouring a glass: the bottle tilts back a little, then is tipped right over onto its side (about its middle,
// shrunk to .85 with the line weight kept so the neck stays in the frame) and a stream of wine runs down from the
// mouth; it glugs twice (the bottle jerks further over and back), then is stood back upright as the last of the
// stream falls away.
const css = `
.la-bottle-wine__bottle { transform-box: view-box; transform-origin: 11px 13px; }
.la-bottle-wine__fx-wine { opacity: 0; }
.la-bottle-wine:hover .la-bottle-wine__bottle, .la-bottle-wine.la-on .la-bottle-wine__bottle { animation: la-bottle-wine-pour 1.2s both; }
.la-bottle-wine:hover .la-bottle-wine__fx-wine, .la-bottle-wine.la-on .la-bottle-wine__fx-wine { animation: la-bottle-wine-stream 1.2s both; }
@keyframes la-bottle-wine-pour {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  10.83% { transform: rotate(-9deg) scale(.97); stroke-width: 2.06px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  33.33% { transform: rotate(104deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  40% { transform: rotate(110deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  46.67% { transform: rotate(104deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  53.33% { transform: rotate(110deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  60.83% { transform: rotate(104deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  91.67%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-bottle-wine-stream {
  0%, 31.67% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: ease-in; }
  32.5% { opacity: 1; }
  39.17%, 61.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  71.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  71.75%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-bottle-wine .la-bottle-wine__bottle, .la-bottle-wine .la-bottle-wine__fx-wine { animation: none !important; } }
`

export function BottleWineIcon({ size = 24, animate, className, ...props }: BottleWineIconProps) {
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
      className={`la-bottle-wine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bottle-wine__bottle">
        <path d="M10 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a6 6 0 0 0 1.2 3.6l.6.8A6 6 0 0 1 17 13v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8a6 6 0 0 1 1.2-3.6l.6-.8A6 6 0 0 0 10 5z" />
        <path d="M17 13h-4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4" />
      </g>
      {/* the wine running out of the mouth while the bottle is tipped over */}
      <path className="la-bottle-wine__fx-wine" pathLength={1} strokeWidth={2} d="M20.2 16.6c.9.5 1.3 1.4 1.3 2.6v3" />
    </svg>
  )
}

export default BottleWineIcon
