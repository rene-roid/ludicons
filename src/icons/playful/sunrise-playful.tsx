import { type SVGProps, useId } from 'react'

export interface SunrisePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cock-a-doodle-doo: the sun ducks under the horizon and comes up out of it huge, rays flashing on, and a rooster steps up in
// front of it, throws back its head and crows; then the sun climbs away into the sky and the next one is already coming up.
const css = `
.la-sunrise-playful .la-sunrise-playful__fx-big, .la-sunrise-playful .la-sunrise-playful__fx-ray-0, .la-sunrise-playful .la-sunrise-playful__fx-ray-1, .la-sunrise-playful .la-sunrise-playful__fx-ray-2, .la-sunrise-playful .la-sunrise-playful__fx-ray-3, .la-sunrise-playful .la-sunrise-playful__fx-ray-4, .la-sunrise-playful .la-sunrise-playful__fx-rooster, .la-sunrise-playful .la-sunrise-playful__fx-rooster-shut, .la-sunrise-playful .la-sunrise-playful__fx-rooster-open { opacity: 0; }
.la-sunrise-playful .la-sunrise-playful__fx-rooster-crow { transform-box: view-box; transform-origin: 11.5px 20px; }
.la-sunrise-playful:hover .la-sunrise-playful__arrow, .la-sunrise-playful.la-on .la-sunrise-playful__arrow { animation: la-sunrise-playful-arrow 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__sun, .la-sunrise-playful.la-on .la-sunrise-playful__sun { animation: la-sunrise-playful-sun 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-big, .la-sunrise-playful.la-on .la-sunrise-playful__fx-big { animation: la-sunrise-playful-big 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-ray-0, .la-sunrise-playful.la-on .la-sunrise-playful__fx-ray-0 { animation: la-sunrise-playful-ray-0 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-ray-1, .la-sunrise-playful.la-on .la-sunrise-playful__fx-ray-1 { animation: la-sunrise-playful-ray-1 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-ray-2, .la-sunrise-playful.la-on .la-sunrise-playful__fx-ray-2 { animation: la-sunrise-playful-ray-2 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-ray-3, .la-sunrise-playful.la-on .la-sunrise-playful__fx-ray-3 { animation: la-sunrise-playful-ray-3 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-ray-4, .la-sunrise-playful.la-on .la-sunrise-playful__fx-ray-4 { animation: la-sunrise-playful-ray-4 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-rooster, .la-sunrise-playful.la-on .la-sunrise-playful__fx-rooster { animation: la-sunrise-playful-rooster 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-rooster-crow, .la-sunrise-playful.la-on .la-sunrise-playful__fx-rooster-crow { animation: la-sunrise-playful-rooster-crow 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-rooster-shut, .la-sunrise-playful.la-on .la-sunrise-playful__fx-rooster-shut { animation: la-sunrise-playful-rooster-shut 1.3s both; }
.la-sunrise-playful:hover .la-sunrise-playful__fx-rooster-open, .la-sunrise-playful.la-on .la-sunrise-playful__fx-rooster-open { animation: la-sunrise-playful-rooster-open 1.3s both; }
@keyframes la-sunrise-playful-arrow {
  0% { opacity: 1;transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  6.9% { opacity: 1;transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.8% { opacity: 1;transform: translate(0px, -1px); animation-timing-function: steps(1, end); }
  13.9% { opacity: 0;transform: translate(0px, 5px); animation-timing-function: steps(1, end); }
  79.2% { opacity: 1;transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.5% { opacity: 1;transform: none; }
  100% { opacity: 1;transform: none; }
}
@keyframes la-sunrise-playful-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.1% { transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  77.7% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sunrise-playful-big {
  0% { opacity: 0; cy: 31px; r: 8.6px; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; cy: 31px; r: 8.6px; animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  36.2% { opacity: 1; cy: 16.3px; r: 8.6px; animation-timing-function: steps(1, end); }
  67.7% { opacity: 1; cy: 16.3px; r: 8.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.2% { opacity: 0; cy: 3.5px; r: 0.6px; }
  100% { opacity: 0; cy: 3.5px; r: 0.6px; }
}
@keyframes la-sunrise-playful-ray-0 {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29.2% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.4% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
}
@keyframes la-sunrise-playful-ray-1 {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  31.5% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.7% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
}
@keyframes la-sunrise-playful-ray-2 {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33.8% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
}
@keyframes la-sunrise-playful-ray-3 {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.2% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
}
@keyframes la-sunrise-playful-ray-4 {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38.5% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.6% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: -0.95; }
}
@keyframes la-sunrise-playful-rooster {
  0% { opacity: 0; transform: translate(0px, 11px); animation-timing-function: steps(1, end); }
  26.9% { opacity: 1; transform: translate(0px, 11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  65.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73% { opacity: 1; transform: translate(0px, 11px); animation-timing-function: steps(1, end); }
  73.1% { opacity: 0; transform: translate(0px, 11px); }
  100% { opacity: 0; transform: translate(0px, 11px); }
}
@keyframes la-sunrise-playful-rooster-crow {
  0% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.1% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.2% { transform: rotate(-15deg); animation-timing-function: steps(1, end); }
  58.5% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sunrise-playful-rooster-shut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44.6% { opacity: 0; animation-timing-function: steps(1, end); }
  59.2% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sunrise-playful-rooster-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.6% { opacity: 1; animation-timing-function: steps(1, end); }
  59.2% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sunrise-playful .la-sunrise-playful__arrow, .la-sunrise-playful .la-sunrise-playful__sun, .la-sunrise-playful .la-sunrise-playful__fx-big, .la-sunrise-playful .la-sunrise-playful__fx-ray-0, .la-sunrise-playful .la-sunrise-playful__fx-ray-1, .la-sunrise-playful .la-sunrise-playful__fx-ray-2, .la-sunrise-playful .la-sunrise-playful__fx-ray-3, .la-sunrise-playful .la-sunrise-playful__fx-ray-4, .la-sunrise-playful .la-sunrise-playful__fx-rooster, .la-sunrise-playful .la-sunrise-playful__fx-rooster-crow, .la-sunrise-playful .la-sunrise-playful__fx-rooster-shut, .la-sunrise-playful .la-sunrise-playful__fx-rooster-open { animation: none !important; } }
`

export function SunrisePlayfulIcon({ size = 24, animate, className, ...props }: SunrisePlayfulIconProps) {
  const id = `la-sunrise-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-sunrise-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sky`}>
          <rect x="-1" y="-2" width="26" height="22" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-sky)`}>
        <g className="la-sunrise-playful__sun">
          <path d="M16 17a4 4 0 0 0-8 0" />
          <path d="m19.07 9.93-1.41 1.41" />
          <path d="M2 17h2" />
          <path d="M20 17h2" />
          <path d="m4.93 9.93 1.41 1.41" />
        </g>
        <circle className="la-sunrise-playful__fx-big" cx="12" cy="16.3" r="8.6" />
        <g transform="translate(2.3 4.2) scale(.8)">
          <g className="la-sunrise-playful__fx-rooster">
            <g className="la-sunrise-playful__fx-rooster-crow">
              <path className="la-sunrise-playful__fx-rooster-body" fill="currentColor" stroke="none" d="M12.9 11.1C12.5 13 11.6 14 10.4 14C9.4 14 9.2 13 9.1 12C8.9 10.3 7.6 9.4 5.9 10C5.2 13.4 6.4 17.4 10 18.4C13.2 19.2 16.3 17.2 16.2 14C16.2 13.2 16 12.6 15.9 12.1L15.4 9.6A1.6 1.6 0 0 0 12.9 11.1Z" />
              <path className="la-sunrise-playful__fx-rooster-comb" strokeWidth={1.9} d="M12.8 9.2v-.1M14.7 8.6v-.1" />
              <path className="la-sunrise-playful__fx-rooster-shut" fill="currentColor" stroke="none" d="M15.2 9.5 18.6 11.1l-2.8 1.3z" />
              <path className="la-sunrise-playful__fx-rooster-open" fill="currentColor" stroke="none" d="M15 9.4 19 8.9 16.2 10.9 18.6 12.8 15.6 12.8z" />
              <path className="la-sunrise-playful__fx-rooster-legs" strokeWidth={1.6} d="M10.2 18v2.4M13 18v2.4" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-sunrise-playful__fx-ray-0" pathLength={1} d="M2.71 10.04L1.72 9.37" />
      <path className="la-sunrise-playful__fx-ray-1" pathLength={1} d="M6.74 6.41L6.18 5.35" />
      <path className="la-sunrise-playful__fx-ray-2" pathLength={1} d="M12 5.1L12 3.9" />
      <path className="la-sunrise-playful__fx-ray-3" pathLength={1} d="M17.26 6.41L17.82 5.35" />
      <path className="la-sunrise-playful__fx-ray-4" pathLength={1} d="M21.29 10.04L22.28 9.37" />
      <g className="la-sunrise-playful__arrow">
        <path d="M12 3v6" />
        <path d="m9 6 3-3 3 3" />
      </g>
      <path d="M22 21H2" />
    </svg>
  )
}

export default SunrisePlayfulIcon
