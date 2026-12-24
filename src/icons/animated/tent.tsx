import { type SVGProps, useId } from 'react'

export interface TentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A night at camp: the moon comes up, the lamp goes on inside and the whole tent glows, the lamp goes out again, and two
// fat Zs float up from whoever is asleep in there (shared with tent-tree).
const css = `
.la-tent .la-tent__fx-z-0, .la-tent .la-tent__fx-z-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-tent .la-tent__fx-lamp { transform-box: view-box; transform-origin: 12px 18px; transform: scale(0); }
.la-tent .la-tent__fx-moon { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-tent:hover .la-tent__fx-lamp, .la-tent.la-on .la-tent__fx-lamp { animation: la-tent-fx-lamp 1.2s both; }
.la-tent:hover .la-tent__fx-moon, .la-tent.la-on .la-tent__fx-moon { animation: la-tent-fx-moon 1.2s both; }
.la-tent:hover .la-tent__fx-z-0, .la-tent.la-on .la-tent__fx-z-0 { animation: la-tent-fx-z-0 1.2s both; }
.la-tent:hover .la-tent__fx-z-1, .la-tent.la-on .la-tent__fx-z-1 { animation: la-tent-fx-z-1 1.2s both; }
@keyframes la-tent-fx-lamp {
  0%, 16.67% { transform: scale(0); animation-timing-function: ease-out; }
  25%, 48.33% { transform: scale(1); animation-timing-function: ease-in; }
  54.17%, 100% { transform: scale(0); }
}
@keyframes la-tent-fx-moon {
  0% { opacity: 0; transform: translate(1px, 8px) scale(.2); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translate(1px, 8px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33%, 81.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.17% { opacity: 1; transform: translate(1px, 8px) scale(.2); animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; transform: translate(1px, 8px) scale(.2); }
}
@keyframes la-tent-fx-z-0 {
  0% { opacity: 0; transform: translate(0, 2px) scale(.4); animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; transform: translate(0, 2px) scale(.4); animation-timing-function: ease-out; }
  75% { opacity: 1; transform: translate(-1px, -4.6px) scale(1.15); animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; transform: translate(-1px, -5px); }
}
@keyframes la-tent-fx-z-1 {
  0% { opacity: 0; transform: translate(0, 2px) scale(.4); animation-timing-function: steps(1, end); }
  65% { opacity: 1; transform: translate(0, 4px) scale(.4); animation-timing-function: linear; }
  75% { opacity: 1; transform: translate(0, 1.8px) scale(.75); animation-timing-function: ease-out; }
  90% { opacity: 1; transform: translate(0, -1.4px); animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: translate(0, -1.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-tent .la-tent__fx-lamp, .la-tent .la-tent__fx-moon, .la-tent .la-tent__fx-z-0, .la-tent .la-tent__fx-z-1 { animation: none !important; } }
`

export function TentIcon({ size = 24, animate, className, ...props }: TentIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lampId = `la-tent-lamp-${uid}`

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
      className={`la-tent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={lampId}>
          <circle className="la-tent__fx-lamp" cx="12" cy="18" r="13" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${lampId})`}>
        <path className="la-tent__fx-lamp-canvas" fill="currentColor" stroke="none" d="M12 6.43 20.5 21h-5L12 15l-3.5 6h-5Z" />
      </g>
      <path d="M3.5 21 14 3" />
      <path d="M20.5 21 10 3" />
      <path d="M15.5 21 12 15l-3.5 6" />
      <path d="M2 21h20" />
      <g className="la-tent__fx-moon">
        <path className="la-tent__fx-moon-shape" fill="currentColor" strokeWidth={1} d="M22.4 6.6a3.2 3.2 0 1 1-3.7-4.3 2.9 2.9 0 0 0 3.7 4.3Z" />
      </g>
      <path className="la-tent__fx-z-0" strokeWidth={1.7} d="M3.2 7.4h3.2l-3.2 3.8h3.2" />
      <path className="la-tent__fx-z-1" strokeWidth={1.7} d="M3.2 7.4h3.2l-3.2 3.8h3.2" />
    </svg>
  )
}

export default TentIcon
