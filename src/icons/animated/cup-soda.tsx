import { type SVGProps, useId } from 'react'

export interface CupSodaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slurp: the cup turns dark with soda from the bottom up and is drunk down in two gulps, each one a bulge running up
// the straw, and then its level rises back to where it was.
const css = `
.la-cup-soda .la-cup-soda__fx-level, .la-cup-soda .la-cup-soda__fx-gulp-1, .la-cup-soda .la-cup-soda__fx-gulp-2 { opacity: 0; }
.la-cup-soda .la-cup-soda__fx-gulp-1, .la-cup-soda .la-cup-soda__fx-gulp-2 { transform-box: view-box; transform-origin: 0 0; }
.la-cup-soda:hover .la-cup-soda__fx-level, .la-cup-soda.la-on .la-cup-soda__fx-level { animation: la-cup-soda-fx-level 1.15s both; }
.la-cup-soda:hover .la-cup-soda__wave, .la-cup-soda.la-on .la-cup-soda__wave { animation: la-cup-soda-wave 1.15s both; }
.la-cup-soda:hover .la-cup-soda__fx-gulp-1, .la-cup-soda.la-on .la-cup-soda__fx-gulp-1 { animation: la-cup-soda-fx-gulp-1 1.15s both; }
.la-cup-soda:hover .la-cup-soda__fx-gulp-2, .la-cup-soda.la-on .la-cup-soda__fx-gulp-2 { animation: la-cup-soda-fx-gulp-2 1.15s both; }
@keyframes la-cup-soda-fx-level {
  0% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39%, 20.87% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.65%, 39.13% { opacity: 1; transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65% { opacity: 1; transform: translateY(9.5px); animation-timing-function: steps(1, end); }
  55.74%, 100% { opacity: 0; transform: translateY(9.5px); }
}
@keyframes la-cup-soda-wave {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.83% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  57.39% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-cup-soda-fx-gulp-1 {
  0% { opacity: 0; transform: translate(12px, 7.4px) scale(.3); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translate(12px, 7.4px) scale(.3); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  24.35% { opacity: 1; transform: translate(12.3px, 6.2px) scale(1); animation-timing-function: linear; }
  32.17% { opacity: 1; transform: translate(12.95px, 2.9px) scale(1); animation-timing-function: linear; }
  37.39% { opacity: 1; transform: translate(15px, 2.1px) scale(.8); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  41.74% { opacity: 1; transform: translate(15.2px, 2px) scale(.3); animation-timing-function: steps(1, end); }
  41.83%, 100% { opacity: 0; transform: translate(15.2px, 2px) scale(.3); }
}
@keyframes la-cup-soda-fx-gulp-2 {
  0% { opacity: 0; transform: translate(12px, 7.4px) scale(.3); animation-timing-function: steps(1, end); }
  38.26% { opacity: 1; transform: translate(12px, 7.4px) scale(.3); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  42.61% { opacity: 1; transform: translate(12.3px, 6.2px) scale(1); animation-timing-function: linear; }
  50.43% { opacity: 1; transform: translate(12.95px, 2.9px) scale(1); animation-timing-function: linear; }
  55.65% { opacity: 1; transform: translate(15px, 2.1px) scale(.8); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  60% { opacity: 1; transform: translate(15.2px, 2px) scale(.3); animation-timing-function: steps(1, end); }
  60.09%, 100% { opacity: 0; transform: translate(15.2px, 2px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-cup-soda .la-cup-soda__fx-level, .la-cup-soda .la-cup-soda__wave, .la-cup-soda .la-cup-soda__fx-gulp-1, .la-cup-soda .la-cup-soda__fx-gulp-2 { animation: none !important; } }
`

export function CupSodaIcon({ size = 24, animate, className, ...props }: CupSodaIconProps) {
  const id = `la-cup-soda-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-cup-soda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cup`}><path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8z" /></clipPath>
      </defs>
      <path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" />
      <path d="M5 8h14" />
      <path d="m12 8 1-6h2" />
      <g clipPath={`url(#${id}-cup)`}>
        <path className="la-cup-soda__wave" d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
        <path className="la-cup-soda__fx-level" d="M4 15h3a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0h3v9H4z" fill="currentColor" />
      </g>
      <circle className="la-cup-soda__fx-gulp-1" r="1.9" fill="currentColor" stroke="none" />
      <circle className="la-cup-soda__fx-gulp-2" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CupSodaIcon
