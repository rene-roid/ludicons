import { useId, type SVGProps } from 'react'

export interface SoupIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Making the soup: the steam clears, a carrot and then a mushroom plop into the bowl, each with a splash, and the soup
// rises solid to the brim. It is ready: fresh steam curls up off it, one wisp after another.
const css = `
.la-soup .la-soup__fx-carrot { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-soup .la-soup__fx-mushroom { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-soup .la-soup__fx-splash-1 { opacity: 0; }
.la-soup .la-soup__fx-splash-2 { opacity: 0; }
.la-soup .la-soup__fx-soup { opacity: 0; }
.la-soup:hover .la-soup__steam-1, .la-soup.la-on .la-soup__steam-1 { animation: la-soup-steam-1 1.25s both; }
.la-soup:hover .la-soup__steam-2, .la-soup.la-on .la-soup__steam-2 { animation: la-soup-steam-2 1.25s both; }
.la-soup:hover .la-soup__steam-3, .la-soup.la-on .la-soup__steam-3 { animation: la-soup-steam-3 1.25s both; }
.la-soup:hover .la-soup__fx-carrot, .la-soup.la-on .la-soup__fx-carrot { animation: la-soup-fx-carrot 1.25s both; }
.la-soup:hover .la-soup__fx-mushroom, .la-soup.la-on .la-soup__fx-mushroom { animation: la-soup-fx-mushroom 1.25s both; }
.la-soup:hover .la-soup__fx-splash-1, .la-soup.la-on .la-soup__fx-splash-1 { animation: la-soup-fx-splash-1 1.25s both; }
.la-soup:hover .la-soup__fx-splash-2, .la-soup.la-on .la-soup__fx-splash-2 { animation: la-soup-fx-splash-2 1.25s both; }
.la-soup:hover .la-soup__fx-soup, .la-soup.la-on .la-soup__fx-soup { animation: la-soup-fx-soup 1.25s both; }
@keyframes la-soup-steam-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  10.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  10.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  60.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-soup-steam-2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  12.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  12.88% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  66.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-soup-steam-3 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  15.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  15.28% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  72% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.8% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-soup-fx-carrot {
  0% { opacity: 0; transform: translate(7.4px, 5px) scale(.4); animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; transform: translate(7.4px, 5px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: translate(7.4px, 5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.4% { opacity: 1; transform: translate(7.4px, 15.5px) rotate(-10deg); animation-timing-function: steps(1, end); }
  30.48% { opacity: 0; transform: translate(7.4px, 15.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(7.4px, 15.5px); }
}
@keyframes la-soup-fx-mushroom {
  0% { opacity: 0; transform: translate(14.2px, 5px) scale(.4); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; transform: translate(14.2px, 5px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.8% { opacity: 1; transform: translate(14.2px, 5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.2% { opacity: 1; transform: translate(14.2px, 15.5px) rotate(14deg); animation-timing-function: steps(1, end); }
  55.28% { opacity: 0; transform: translate(14.2px, 15.5px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(14.2px, 15.5px); }
}
@keyframes la-soup-fx-splash-1 {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.6% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  34.8% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.2% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  41.28% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.95; }
}
@keyframes la-soup-fx-splash-2 {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.4% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  59.6% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  66.08% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.95; }
}
@keyframes la-soup-fx-soup {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { opacity: 1; transform: translateY(4.4px); animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: translateY(4.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2% { opacity: 1; transform: translateY(0px); animation-timing-function: steps(1, end); }
  74.4% { opacity: 1; transform: translateY(0px); animation-timing-function: ease-in-out; }
  96% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  96.08% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-soup .la-soup__steam-1, .la-soup .la-soup__steam-2, .la-soup .la-soup__steam-3, .la-soup .la-soup__fx-carrot, .la-soup .la-soup__fx-mushroom, .la-soup .la-soup__fx-splash-1, .la-soup .la-soup__fx-splash-2, .la-soup .la-soup__fx-soup { animation: none !important; } }
`

export function SoupIcon({ size = 24, animate, className, ...props }: SoupIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-soup${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-soup-air-${id}`}>
          <rect x="0" y="0" width="24" height="11.4" />
        </clipPath>
        <clipPath id={`la-soup-bowl-${id}`}>
          <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
        </clipPath>
      </defs>
      <path className="la-soup__steam-2" pathLength={1} d="M11.248 3c.273.1.808.53.747 1.36-.05.83-.938 1.2-.989 2.02-.06.78.333 1.24.727 1.62" />
      <path className="la-soup__steam-3" pathLength={1} d="M16.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.725 1.62" />
      <path className="la-soup__steam-1" pathLength={1} d="M6.252 3c.268.1.794.53.745 1.36-.06.83-.923 1.2-.993 2.02-.05.78.338 1.24.735 1.62" />
      <path d="M19.5 12 22 6" />
      <g clipPath={`url(#la-soup-air-${id})`}>
        <g className="la-soup__fx-carrot">
          <path className="la-soup__fx-carrot-root" fill="currentColor" stroke="none" d="M-2.3-.9C-2.3-2.3 2.3-2.3 2.3-.9 2.3 1.2.8 4 0 4S-2.3 1.2-2.3-.9z" />
          <path className="la-soup__fx-carrot-leaves" strokeWidth={1.4} d="M0-2V-4M-.4-2-2-3.6M.4-2 2-3.6" />
        </g>
        <g className="la-soup__fx-mushroom">
          <path className="la-soup__fx-mushroom-solid" fill="currentColor" stroke="none" d="M-3.8.3C-3.8-2.6-2-4 0-4S3.8-2.6 3.8.3C3.8.9 3.4 1 3 1H1.4L1.7 3.2C1.8 3.8 1.4 4 1 4H-1C-1.4 4-1.8 3.8-1.7 3.2L-1.4 1H-3C-3.4 1-3.8.9-3.8.3z" />
        </g>
      </g>
      <path className="la-soup__fx-splash-1" pathLength={1} strokeWidth={1.6} d="M4.2 9.2 2.6 6.9" />
      <path className="la-soup__fx-splash-1" pathLength={1} strokeWidth={1.6} d="M10.6 9.2 12.2 6.9" />
      <path className="la-soup__fx-splash-2" pathLength={1} strokeWidth={1.6} d="M10.8 9.2 9 6.6" />
      <path className="la-soup__fx-splash-2" pathLength={1} strokeWidth={1.6} d="M17 9.2 18.4 6.6" />
      <g clipPath={`url(#la-soup-bowl-${id})`}>
        <path className="la-soup__fx-soup" fill="currentColor" stroke="none" d="M2 12h20v10H2z" />
      </g>
      <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
      <path d="M7 21h10" />
    </svg>
  )
}

export default SoupIcon
