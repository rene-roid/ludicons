import type { SVGProps } from 'react'

export interface LigatureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tie comes undone: the i hops off the f and catches the drop at the end of its hook as its own dot, so f and i stand
// there as two letters; then the i hops back, the hook swallows the dot and they lock into one, bold for a beat.
const css = `
.la-ligature .la-ligature__fx-dot { opacity: 0; }
.la-ligature:hover .la-ligature__f, .la-ligature.la-on .la-ligature__f { animation: la-ligature-f 1.15s both; }
.la-ligature:hover .la-ligature__all, .la-ligature.la-on .la-ligature__all { animation: la-ligature-all 1.15s both; }
.la-ligature:hover .la-ligature__i, .la-ligature.la-on .la-ligature__i { animation: la-ligature-i 1.15s both; }
.la-ligature:hover .la-ligature__fx-dot, .la-ligature.la-on .la-ligature__fx-dot { animation: la-ligature-dot 1.15s both; }
@keyframes la-ligature-f {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.3% { stroke-dasharray: 0.87 2; animation-timing-function: linear; }
  56.52% { stroke-dasharray: 0.87 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83% { stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-ligature-all {
  0% { stroke-width: 2; animation-timing-function: linear; }
  68.26% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.04% { stroke-width: 3; animation-timing-function: linear; }
  78.26% { stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { stroke-width: 2; animation-timing-function: linear; }
  100% { stroke-width: 2; }
}
@keyframes la-ligature-i {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  11.3% { transform: translate(1.7px, -2.4px); animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  22.61% { transform: translate(3px, 0px); animation-timing-function: linear; }
  48.7% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  60% { transform: translate(1.3px, -2.4px); animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  70.43% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-ligature-dot {
  0% { opacity: 0; transform: translate(15.46px, 6px); animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: translate(15.46px, 6px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  13.91% { opacity: 1; transform: translate(17.8px, 3.4px); animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  25.22% { opacity: 1; transform: translate(19px, 7.4px); animation-timing-function: linear; }
  28.7% { opacity: 1; transform: translate(19px, 7.4px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  36.52% { opacity: 1; transform: translate(19px, 4.4px); animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  44.35% { opacity: 1; transform: translate(19px, 7.4px); animation-timing-function: linear; }
  48.7% { opacity: 1; transform: translate(19px, 7.4px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  60% { opacity: 1; transform: translate(17.6px, 3.6px); animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  67.83% { opacity: 1; transform: translate(15.46px, 6px); animation-timing-function: steps(1, end); }
  67.91% { opacity: 0; transform: translate(15.46px, 6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(15.46px, 6px); }
}
@media (prefers-reduced-motion: reduce) { .la-ligature .la-ligature__f, .la-ligature .la-ligature__all, .la-ligature .la-ligature__i, .la-ligature .la-ligature__fx-dot { animation: none !important; } }
`

export function LigatureIcon({ size = 24, animate, className, ...props }: LigatureIconProps) {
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
      className={`la-ligature${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ligature__all">
        <g className="la-ligature__i">
          <path d="M14 12h2v8" />
          <path d="M14 20h4" />
        </g>
        <path d="M6 12h4" />
        <path d="M6 20h4" />
        <path className="la-ligature__f" pathLength={1} d="M8 20V8a4 4 0 0 1 7.464-2" />
      </g>
      <circle className="la-ligature__fx-dot" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default LigatureIcon
