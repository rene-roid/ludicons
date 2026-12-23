import { useId, type SVGProps } from 'react'

export interface CupSodaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slurp: the cup turns solid with soda and is drunk down in two gulps, each one a bulge running up the straw,
// then it fizzes full again with bubbles rising through it.
const css = `
.la-cup-soda .la-cup-soda__fx-soda, .la-cup-soda .la-cup-soda__fx-gulp-1, .la-cup-soda .la-cup-soda__fx-gulp-2 { opacity: 0; }
.la-cup-soda .la-cup-soda__fx-gulp-1, .la-cup-soda .la-cup-soda__fx-gulp-2 { transform-box: view-box; transform-origin: 0 0; }
.la-cup-soda .la-cup-soda__fx-bubble-1 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-cup-soda .la-cup-soda__fx-bubble-2 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-cup-soda .la-cup-soda__fx-bubble-3 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-cup-soda .la-cup-soda__fx-level { opacity: 0; }
.la-cup-soda:hover .la-cup-soda__fx-soda, .la-cup-soda.la-on .la-cup-soda__fx-soda { animation: la-cup-soda-soda 1.2s both; }
.la-cup-soda:hover .la-cup-soda__fx-level, .la-cup-soda.la-on .la-cup-soda__fx-level { animation: la-cup-soda-level 1.2s both; }
.la-cup-soda:hover .la-cup-soda__wave, .la-cup-soda.la-on .la-cup-soda__wave { animation: la-cup-soda-wave 1.2s both; }
.la-cup-soda:hover .la-cup-soda__fx-gulp-1, .la-cup-soda.la-on .la-cup-soda__fx-gulp-1 { animation: la-cup-soda-gulp-1 1.2s both; }
.la-cup-soda:hover .la-cup-soda__fx-gulp-2, .la-cup-soda.la-on .la-cup-soda__fx-gulp-2 { animation: la-cup-soda-gulp-2 1.2s both; }
.la-cup-soda:hover .la-cup-soda__fx-bubble-1, .la-cup-soda.la-on .la-cup-soda__fx-bubble-1 { animation: la-cup-soda-bubble-1 1.2s both; }
.la-cup-soda:hover .la-cup-soda__fx-bubble-2, .la-cup-soda.la-on .la-cup-soda__fx-bubble-2 { animation: la-cup-soda-bubble-2 1.2s both; }
.la-cup-soda:hover .la-cup-soda__fx-bubble-3, .la-cup-soda.la-on .la-cup-soda__fx-bubble-3 { animation: la-cup-soda-bubble-3 1.2s both; }
@keyframes la-cup-soda-soda {
  0% { opacity: 0; animation-timing-function: ease-out; }
  7% { opacity: 1; animation-timing-function: linear; }
  86% { opacity: 1; animation-timing-function: ease-out; }
  97% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-cup-soda-level {
  0%, 10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  26% { opacity: 1; transform: translateY(2.6px); animation-timing-function: linear; }
  30% { opacity: 1; transform: translateY(2.6px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  46% { opacity: 1; transform: translateY(7.4px); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(7.4px); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  82% { opacity: 1; transform: none; }
  99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cup-soda-wave {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7% { opacity: 0; animation-timing-function: steps(1, end); }
  86% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-cup-soda-gulp-1 {
  0% { opacity: 0; transform: translate(12px, 7.4px) scale(0.5); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translate(12px, 7.4px) scale(0.5); animation-timing-function: ease-in; }
  15% { opacity: 1; transform: translate(12.3px, 6.2px) scale(1); animation-timing-function: linear; }
  23% { opacity: 1; transform: translate(12.95px, 2.9px) scale(1); animation-timing-function: linear; }
  28% { opacity: 1; transform: translate(15px, 2.9px) scale(0.9); animation-timing-function: ease-out; }
  32% { opacity: 1; transform: translate(15.2px, 2.2px) scale(0.4); animation-timing-function: steps(1, end); }
  32.1% { opacity: 0; transform: translate(15.2px, 2.2px) scale(0.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(15.2px, 2.2px) scale(0.4); }
}
@keyframes la-cup-soda-gulp-2 {
  0% { opacity: 0; transform: translate(12px, 7.4px) scale(0.5); animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: translate(12px, 7.4px) scale(0.5); animation-timing-function: ease-in; }
  35% { opacity: 1; transform: translate(12.3px, 6.2px) scale(1); animation-timing-function: linear; }
  43% { opacity: 1; transform: translate(12.95px, 2.9px) scale(1); animation-timing-function: linear; }
  48% { opacity: 1; transform: translate(15px, 2.9px) scale(0.9); animation-timing-function: ease-out; }
  52% { opacity: 1; transform: translate(15.2px, 2.2px) scale(0.4); animation-timing-function: steps(1, end); }
  52.1% { opacity: 0; transform: translate(15.2px, 2.2px) scale(0.4); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(15.2px, 2.2px) scale(0.4); }
}
@keyframes la-cup-soda-bubble-1 {
  0% { transform: translateY(3px) scale(0); animation-timing-function: steps(1, end); }
  54% { transform: translateY(3px) scale(.5); animation-timing-function: ease-out; }
  74% { transform: translateY(-3px) scale(1); animation-timing-function: steps(1, end); }
  74.1% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-cup-soda-bubble-2 {
  0% { transform: translateY(3px) scale(0); animation-timing-function: steps(1, end); }
  60% { transform: translateY(3px) scale(.5); animation-timing-function: ease-out; }
  80% { transform: translateY(-3px) scale(1); animation-timing-function: steps(1, end); }
  80.1% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-cup-soda-bubble-3 {
  0% { transform: translateY(3px) scale(0); animation-timing-function: steps(1, end); }
  66% { transform: translateY(3px) scale(.5); animation-timing-function: ease-out; }
  86% { transform: translateY(-3px) scale(1); animation-timing-function: steps(1, end); }
  86.1% { transform: scale(0); animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-cup-soda .la-cup-soda__fx-soda, .la-cup-soda .la-cup-soda__fx-level, .la-cup-soda .la-cup-soda__wave, .la-cup-soda .la-cup-soda__fx-gulp-1, .la-cup-soda .la-cup-soda__fx-gulp-2, .la-cup-soda .la-cup-soda__fx-bubble-1, .la-cup-soda .la-cup-soda__fx-bubble-2, .la-cup-soda .la-cup-soda__fx-bubble-3 { animation: none !important; } }
`

export function CupSodaIcon({ size = 24, animate, className, ...props }: CupSodaIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-cup-soda-clip-${uid}`
  const maskId = `la-cup-soda-mask-${uid}`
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
        <clipPath id={clipId}>
          <path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8z" />
        </clipPath>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-cup-soda__fx-bubble-1" cx="10" cy="18.4" r="1.2" fill="#000" stroke="none" />
          <circle className="la-cup-soda__fx-bubble-2" cx="14" cy="19" r="1.2" fill="#000" stroke="none" />
          <circle className="la-cup-soda__fx-bubble-3" cx="11.6" cy="19.6" r="1.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" />
      <path d="M5 8h14" />
      <path className="la-cup-soda__wave" d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
      <path d="m12 8 1-6h2" />
      {/* the soda with its bubbles, and the gulps that travel up the straw */}
      <g className="la-cup-soda__fx-soda" clipPath={`url(#${clipId})`}>
        <g mask={`url(#${maskId})`}>
          <path className="la-cup-soda__fx-level" d="M4 15h3a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0h3v9H4z" fill="currentColor" />
        </g>
      </g>
      <circle className="la-cup-soda__fx-gulp-1" r="1.9" fill="currentColor" stroke="none" />
      <circle className="la-cup-soda__fx-gulp-2" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default CupSodaIcon
