import type { SVGProps } from 'react'

export interface ZodiacPiscesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two fish tug against the cord that ties them: they heave apart twice, bodies bending as the cord holds their
// middles, then the cord wins and yanks them together; they drift back apart to rest.
// Each fish is two __fx halves hinged where the cord is tied, so it can bend.
const css = `
.la-zodiac-pisces .la-zodiac-pisces__cord { transform-box: view-box; transform-origin: 12px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__half-a { transform-box: view-box; transform-origin: 8px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__half-b { transform-box: view-box; transform-origin: 8px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__half-c { transform-box: view-box; transform-origin: 16px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__half-d { transform-box: view-box; transform-origin: 16px 12px; }
.la-zodiac-pisces .la-zodiac-pisces__fx-half { opacity: 0; }
.la-zodiac-pisces:hover .la-zodiac-pisces__still, .la-zodiac-pisces.la-on .la-zodiac-pisces__still { animation: la-zodiac-pisces-hide 1100ms steps(1, end) both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fx-half, .la-zodiac-pisces.la-on .la-zodiac-pisces__fx-half { animation: la-zodiac-pisces-show 1100ms steps(1, end) both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fish-l, .la-zodiac-pisces.la-on .la-zodiac-pisces__fish-l { animation: la-zodiac-pisces-fish-l 1100ms linear both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__fish-r, .la-zodiac-pisces.la-on .la-zodiac-pisces__fish-r { animation: la-zodiac-pisces-fish-r 1100ms linear both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__half-a, .la-zodiac-pisces.la-on .la-zodiac-pisces__half-a { animation: la-zodiac-pisces-up 1100ms linear both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__half-d, .la-zodiac-pisces.la-on .la-zodiac-pisces__half-d { animation: la-zodiac-pisces-up 1100ms linear both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__half-b, .la-zodiac-pisces.la-on .la-zodiac-pisces__half-b { animation: la-zodiac-pisces-down 1100ms linear both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__half-c, .la-zodiac-pisces.la-on .la-zodiac-pisces__half-c { animation: la-zodiac-pisces-down 1100ms linear both; }
.la-zodiac-pisces:hover .la-zodiac-pisces__cord, .la-zodiac-pisces.la-on .la-zodiac-pisces__cord { animation: la-zodiac-pisces-cord 1100ms linear both; }
@keyframes la-zodiac-pisces-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-pisces-show {
  0% { opacity: 0; }
  0.5% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-zodiac-pisces-fish-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.3,0,.3,1); }
  20.91% { transform: translateX(-1.4px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-0.4px); animation-timing-function: ease-in-out; }
  39.09% { transform: translateX(-1.6px); animation-timing-function: linear; }
  45.45% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56.36% { transform: translateX(2.6px); animation-timing-function: linear; }
  65.45% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-zodiac-pisces-fish-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.3,0,.3,1); }
  20.91% { transform: translateX(1.4px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(0.4px); animation-timing-function: ease-in-out; }
  39.09% { transform: translateX(1.6px); animation-timing-function: linear; }
  45.45% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56.36% { transform: translateX(-2.6px); animation-timing-function: linear; }
  65.45% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-zodiac-pisces-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.3,0,.3,1); }
  20.91% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  39.09%, 45.45% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56.36%, 65.45% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-zodiac-pisces-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.3,0,.3,1); }
  20.91% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  39.09%, 45.45% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56.36%, 65.45% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-zodiac-pisces-cord {
  0% { transform: none; animation-timing-function: cubic-bezier(.3,0,.3,1); }
  20.91% { transform: scaleX(1.17); animation-timing-function: ease-in-out; }
  30% { transform: scaleX(1.05); animation-timing-function: ease-in-out; }
  39.09%, 45.45% { transform: scaleX(1.2); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56.36%, 65.45% { transform: scaleX(.72); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-pisces .la-zodiac-pisces__still, .la-zodiac-pisces .la-zodiac-pisces__fx-half, .la-zodiac-pisces .la-zodiac-pisces__fish-l, .la-zodiac-pisces .la-zodiac-pisces__fish-r, .la-zodiac-pisces .la-zodiac-pisces__half-a, .la-zodiac-pisces .la-zodiac-pisces__half-d, .la-zodiac-pisces .la-zodiac-pisces__half-b, .la-zodiac-pisces .la-zodiac-pisces__half-c, .la-zodiac-pisces .la-zodiac-pisces__cord { animation: none !important; } }
`

export function ZodiacPiscesIcon({ size = 24, animate, className, ...props }: ZodiacPiscesIconProps) {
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
      className={`la-zodiac-pisces${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-pisces__still" d="M19 21a15 15 0 0 1 0-18" />
      <path className="la-zodiac-pisces__cord" d="M20 12H4" />
      <path className="la-zodiac-pisces__still" d="M5 3a15 15 0 0 1 0 18" />
      <g className="la-zodiac-pisces__fish-l">
        <g className="la-zodiac-pisces__half-a">
          <path className="la-zodiac-pisces__fx-half" d="M5 3A15 15 0 0 1 8 12" />
        </g>
        <g className="la-zodiac-pisces__half-b">
          <path className="la-zodiac-pisces__fx-half" d="M8 12A15 15 0 0 1 5 21" />
        </g>
      </g>
      <g className="la-zodiac-pisces__fish-r">
        <g className="la-zodiac-pisces__half-c">
          <path className="la-zodiac-pisces__fx-half" d="M16 12A15 15 0 0 1 19 3" />
        </g>
        <g className="la-zodiac-pisces__half-d">
          <path className="la-zodiac-pisces__fx-half" d="M19 21A15 15 0 0 1 16 12" />
        </g>
      </g>
    </svg>
  )
}

export default ZodiacPiscesIcon
