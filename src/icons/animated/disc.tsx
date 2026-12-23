import { useId } from 'react'
import type { SVGProps } from 'react'

export interface DiscIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Burned: ink spreads over the disc from the middle out to the rim until it is solid, two broad flashes of light
// sweep round on it as it whirls, and the ink runs out again from the middle to the rim.
const css = `
.la-disc .la-disc__fx-ink { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc .la-disc__fx-clear { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc .la-disc__fx-shine { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc .la-disc__fx-ink { transform: scale(0); }
.la-disc .la-disc__fx-clear { transform: scale(0); }
.la-disc .la-disc__fx-disc { opacity: 0; }
.la-disc .la-disc__fx-shine { opacity: 0; }
.la-disc:hover .la-disc__fx-ink, .la-disc.la-on .la-disc__fx-ink { animation: la-disc-ink 1.2s both; }
.la-disc:hover .la-disc__fx-clear, .la-disc.la-on .la-disc__fx-clear { animation: la-disc-clear 1.2s both; }
.la-disc:hover .la-disc__fx-disc, .la-disc.la-on .la-disc__fx-disc { animation: la-disc-disc 1.2s both; }
.la-disc:hover .la-disc__fx-shine, .la-disc.la-on .la-disc__fx-shine { animation: la-disc-shine 1.2s both; }
@keyframes la-disc-ink {
  0% { transform: scale(.47); animation-timing-function: cubic-bezier(.3, .2, .4, 1); }
  24%, 97% { transform: scale(1); animation-timing-function: steps(1, end); }
  98%, 100% { transform: scale(0); }
}
@keyframes la-disc-clear {
  0%, 74% { transform: scale(.47); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  96%, 98% { transform: scale(1); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: scale(0); }
}
@keyframes la-disc-disc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-disc-shine {
  0%, 6% { opacity: 1; transform: rotate(-60deg); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96%, 100% { opacity: 1; transform: rotate(480deg); }
}
@media (prefers-reduced-motion: reduce) { .la-disc .la-disc__fx-ink, .la-disc .la-disc__fx-clear, .la-disc .la-disc__fx-disc, .la-disc .la-disc__fx-shine { animation: none !important; } }
`

export function DiscIcon({ size = 24, animate, className, ...props }: DiscIconProps) {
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
      className={`la-disc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-disc-burn-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-disc__fx-ink" cx="12" cy="12" r="9.5" fill="#fff" stroke="none" />
          <circle className="la-disc__fx-clear" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle cx="12" cy="12" r="4.6" fill="#000" stroke="none" />
          <path className="la-disc__fx-shine" d="M12.7815 10.159L15.5166 3.7155A9 9 0 0 1 20.2845 8.4834L13.841 11.2185zM11.2185 13.841L8.4834 20.2845A9 9 0 0 1 3.7155 15.5166L10.159 12.7815z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2" />
      <g mask={`url(#la-disc-burn-${uid})`}>
        <circle className="la-disc__fx-disc" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default DiscIcon
