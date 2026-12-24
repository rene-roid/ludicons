import { type SVGProps, useId } from 'react'

export interface GlobeXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No connection: the X lifts off its corner and the globe begins to spin, faster and faster, until the X slams back down and
// stops it dead, with the whole globe taking the blow. Each curved line is half of an ellipse whose width follows the turn.
const css = `
.la-globe-x .la-globe-x__fx-turn { opacity: 0; }
.la-globe-x .la-globe-x__x { transform-box: view-box; transform-origin: 18.5px 5.5px; }
.la-globe-x:hover .la-globe-x__x, .la-globe-x.la-on .la-globe-x__x { animation: la-globe-x-x 0.9s both; }
.la-globe-x:hover .la-globe-x__world, .la-globe-x.la-on .la-globe-x__world { animation: la-globe-x-world 0.9s both; }
.la-globe-x:hover .la-globe-x__globe, .la-globe-x.la-on .la-globe-x__globe { animation: la-globe-x-globe 0.9s both; }
.la-globe-x:hover .la-globe-x__fx-turn, .la-globe-x.la-on .la-globe-x__fx-turn { animation: la-globe-x-turn 0.9s both; }
.la-globe-x:hover .la-globe-x__fx-turn-a, .la-globe-x.la-on .la-globe-x__fx-turn-a { animation: la-globe-x-turn-a 0.9s both; }
.la-globe-x:hover .la-globe-x__fx-turn-b, .la-globe-x.la-on .la-globe-x__fx-turn-b { animation: la-globe-x-turn-b 0.9s both; }
.la-globe-x:hover .la-globe-x__fx-turn-c, .la-globe-x.la-on .la-globe-x__fx-turn-c { animation: la-globe-x-turn-c 0.9s both; }
.la-globe-x:hover .la-globe-x__fx-turn-d, .la-globe-x.la-on .la-globe-x__fx-turn-d { animation: la-globe-x-turn-d 0.9s both; }
@keyframes la-globe-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.889%, 53.333% { transform: rotate(15deg) scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.444%, 71.111% { transform: scale(.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.333%, 100% { transform: none; }
}
@keyframes la-globe-x-world {
  0%, 64.444% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.111% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.333%, 100% { transform: none; }
}
@keyframes la-globe-x-globe {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.667% { opacity: 0; animation-timing-function: steps(1, end); }
  64.667%, 100% { opacity: 1; }
}
@keyframes la-globe-x-turn {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.667% { opacity: 1; animation-timing-function: steps(1, end); }
  64.667%, 100% { opacity: 0; }
}
@keyframes la-globe-x-turn-a {
  6.667% { rx: 4px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  14.856% { rx: 3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  23.278% { rx: 0px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  23.4% { rx: 0px; stroke-dashoffset: .25; animation-timing-function: linear; }
  39.533% { rx: 8.3px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  39.644% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  48.433% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  48.556% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  56.978% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  57.1% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  64.444%, 100% { rx: 4px; stroke-dashoffset: -.25; }
}
@keyframes la-globe-x-turn-b {
  6.667% { rx: 4px; stroke-dashoffset: .25; animation-timing-function: linear; }
  14.733% { rx: 4.9px; stroke-dashoffset: .25; animation-timing-function: linear; }
  26.411% { rx: 8.3px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  26.533% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  37.367% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  37.478% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  46.389% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  46.511% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  51.811% { rx: 5.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  58.911% { rx: 0.1px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  59.033% { rx: 0px; stroke-dashoffset: .25; animation-timing-function: linear; }
  64.444%, 100% { rx: 4px; stroke-dashoffset: .25; }
}
@keyframes la-globe-x-turn-c {
  6.667% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  23.278% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  23.4% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  35.078% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  35.2% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  41.089% { rx: 5.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  48.433% { rx: 0px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  48.556% { rx: 0.1px; stroke-dashoffset: .25; animation-timing-function: linear; }
  55.656% { rx: 5.3px; stroke-dashoffset: .25; animation-timing-function: linear; }
  60.956% { rx: 8.3px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  61.078% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  64.444%, 100% { rx: 10px; stroke-dashoffset: .25; }
}
@keyframes la-globe-x-turn-d {
  6.667% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  19.667% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  19.789% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  28.333% { rx: 5.4px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  37.367% { rx: 0px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  37.478% { rx: 0.1px; stroke-dashoffset: .25; animation-timing-function: linear; }
  45.422% { rx: 5.5px; stroke-dashoffset: .25; animation-timing-function: linear; }
  50.367% { rx: 8.2px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  50.478% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  58.911% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  59.033% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  64.444%, 100% { rx: 10px; stroke-dashoffset: -.25; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-x .la-globe-x__x, .la-globe-x .la-globe-x__world, .la-globe-x .la-globe-x__globe, .la-globe-x .la-globe-x__fx-turn, .la-globe-x .la-globe-x__fx-turn-a, .la-globe-x .la-globe-x__fx-turn-b, .la-globe-x .la-globe-x__fx-turn-c, .la-globe-x .la-globe-x__fx-turn-d { animation: none !important; } }
`

export function GlobeXIcon({ size = 24, animate, className, ...props }: GlobeXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontId = `la-globe-x-front-${uid}`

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
      className={`la-globe-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frontId}>
          <path d="M0 0h12v11h12v13H0z" />
        </clipPath>
      </defs>
      <path className="la-globe-x__x" d="m16 3 5 5" />
      <g className="la-globe-x__world">
        <path className="la-globe-x__globe" d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10" />
        <g className="la-globe-x__fx-turn">
          <path className="la-globe-x__fx-turn-p" d="M2 12h20A10 10 0 1 1 12 2" />
          <g clipPath={`url(#${frontId})`}>
            <ellipse className="la-globe-x__fx-turn-a" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
            <ellipse className="la-globe-x__fx-turn-b" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
            <ellipse className="la-globe-x__fx-turn-c" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
            <ellipse className="la-globe-x__fx-turn-d" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
          </g>
        </g>
      </g>
      <path className="la-globe-x__x" d="m21 3-5 5" />
    </svg>
  )
}

export default GlobeXIcon
