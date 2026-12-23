import type { SVGProps } from 'react'

export interface GalaxyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Big bang: the whole galaxy is sucked into its own core, stars and all, until there is nothing but one bright point;
// it goes off in a flash and the galaxy comes whirling back out of it, its stars twinkling.
const css = `
.la-galaxy .la-galaxy__disc { transform-box: view-box; transform-origin: 12px 12px; }
.la-galaxy .la-galaxy__fx-core { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-galaxy .la-galaxy__fx-ray { opacity: 0; }
.la-galaxy .la-galaxy__fx-star-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-galaxy .la-galaxy__fx-star-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-galaxy:hover .la-galaxy__disc, .la-galaxy.la-on .la-galaxy__disc { animation: la-galaxy-disc 1.25s both; }
.la-galaxy:hover .la-galaxy__fx-core, .la-galaxy.la-on .la-galaxy__fx-core { animation: la-galaxy-core 1.25s both; }
.la-galaxy:hover .la-galaxy__fx-ray, .la-galaxy.la-on .la-galaxy__fx-ray { animation: la-galaxy-ray 1.25s both; }
.la-galaxy:hover .la-galaxy__fx-star-1, .la-galaxy.la-on .la-galaxy__fx-star-1 { animation: la-galaxy-s1 1.25s both; }
.la-galaxy:hover .la-galaxy__fx-star-2, .la-galaxy.la-on .la-galaxy__fx-star-2 { animation: la-galaxy-s2 1.25s both; }
@keyframes la-galaxy-disc {
  0% { transform: rotate(0deg) scale(1); stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  26.4% { transform: rotate(-230deg) scale(.16); stroke-width: 3; animation-timing-function: linear; }
  37.6% { transform: rotate(-300deg) scale(.16); stroke-width: 3; animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  80% { transform: rotate(-720deg) scale(1); stroke-width: 2; animation-timing-function: steps(1, end); }
  80.8% { transform: none; stroke-width: 2; }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-galaxy-core {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.6% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.4% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  54.48% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-galaxy-ray {
  0% { opacity: 0; stroke-dasharray: .3 1.6; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38.4% { opacity: 1; stroke-dasharray: .3 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; stroke-dasharray: .55 1.6; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.4% { opacity: 1; stroke-dasharray: .05 1.6; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  54.48% { opacity: 0; stroke-dasharray: .05 1.6; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .05 1.6; stroke-dashoffset: -.97; }
}
@keyframes la-galaxy-s1 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  67.2% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  87.28% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-galaxy-s2 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  74.4% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  87.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.4% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  94.48% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-galaxy .la-galaxy__disc, .la-galaxy .la-galaxy__fx-core, .la-galaxy .la-galaxy__fx-ray, .la-galaxy .la-galaxy__fx-star-1, .la-galaxy .la-galaxy__fx-star-2 { animation: none !important; } }
`

export function GalaxyIcon({ size = 24, animate, className, ...props }: GalaxyIconProps) {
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
      className={`la-galaxy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-galaxy__disc">
        <path d="M16.005 15.108a5.041 6.52 28.25 0 0-8.008-6.217 5.041 6.52 28.25 0 0 8.008 6.217A11.884 7.288-60.76 0 1 4.029 7.001" />
        <path d="M17 21h.01" />
        <path d="M7 3h.01" />
        <path d="M7.997 8.891a11.885 7.288-60.756 0 1 11.977 8.107" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <path className="la-galaxy__fx-star-1" fill="currentColor" stroke="none" d="M7 0.1Q7.64 2.36 9.9 3Q7.64 3.64 7 5.9Q6.36 3.64 4.1 3Q6.36 2.36 7 0.1z" />
        <path className="la-galaxy__fx-star-2" fill="currentColor" stroke="none" d="M17 18.1Q17.64 20.36 19.9 21Q17.64 21.64 17 23.9Q16.36 21.64 14.1 21Q16.36 20.36 17 18.1z" />
      </g>
      <circle className="la-galaxy__fx-core" fill="currentColor" stroke="none" cx="12" cy="12" r="4.4" />
      <path className="la-galaxy__fx-ray" pathLength={1} d="M16.17 13.69L21.83 15.97" />
      <path className="la-galaxy__fx-ray" pathLength={1} d="M12.63 16.46L13.48 22.5" />
      <path className="la-galaxy__fx-ray" pathLength={1} d="M8.45 14.77L3.65 18.53" />
      <path className="la-galaxy__fx-ray" pathLength={1} d="M7.83 10.31L2.17 8.03" />
      <path className="la-galaxy__fx-ray" pathLength={1} d="M11.37 7.54L10.52 1.5" />
      <path className="la-galaxy__fx-ray" pathLength={1} d="M15.55 9.23L20.35 5.47" />
    </svg>
  )
}

export default GalaxyIcon
