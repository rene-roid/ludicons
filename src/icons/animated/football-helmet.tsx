import { type SVGProps, useId } from 'react'

export interface FootballHelmetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Incomplete pass: a football comes down out of the sky, smacks into the face mask and gets stuck in the bars,
// knocking the helmet back; the player stands there a moment with it in his face, then shakes his head hard and it
// drops out. A halo riding with the ball keeps the bars clear of it.
const css = `
.la-football-helmet { overflow: visible; }
.la-football-helmet .la-football-helmet__helmet { transform-box: view-box; transform-origin: 8px 21px; }
.la-football-helmet .la-football-helmet__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-football-helmet .la-football-helmet__fx-halo { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-football-helmet:hover .la-football-helmet__helmet, .la-football-helmet.la-on .la-football-helmet__helmet { animation: la-football-helmet-knock 1.35s both; }
.la-football-helmet:hover .la-football-helmet__fx-ball, .la-football-helmet.la-on .la-football-helmet__fx-ball { animation: la-football-helmet-throw 1.35s both; }
.la-football-helmet:hover .la-football-helmet__fx-halo, .la-football-helmet.la-on .la-football-helmet__fx-halo { animation: la-football-helmet-throw 1.35s both; }
@keyframes la-football-helmet-throw {
  0% { opacity: 0; transform: translate(41px, 2px) rotate(30deg); animation-timing-function: steps(1, end); }
  5.19% { opacity: 1; transform: translate(41px, 2px) rotate(30deg); animation-timing-function: cubic-bezier(.4, .2, .8, .9); }
  24.44% { opacity: 1; transform: translate(20.6px, 15.6px) rotate(-14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.89% { opacity: 1; transform: translate(19px, 14.9px) rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.04% { opacity: 1; transform: translate(20.4px, 15.5px) rotate(-14deg); animation-timing-function: linear; }
  51.85% { opacity: 1; transform: translate(20.4px, 15.5px) rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.3% { opacity: 1; transform: translate(19.4px, 15.8px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.74% { opacity: 1; transform: translate(21.4px, 15.7px) rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  77.04% { opacity: 1; transform: translate(28px, 33px) rotate(130deg); animation-timing-function: steps(1, end); }
  77.11%, 100% { opacity: 0; transform: translate(28px, 33px) rotate(130deg); }
}
@keyframes la-football-helmet-knock {
  0%, 24.07% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.89% { transform: translateX(-1.6px) rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.04% { transform: rotate(-1deg); animation-timing-function: linear; }
  51.11% { transform: rotate(-1deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.3% { transform: translateX(-.8px) rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.48% { transform: translateX(.6px) rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.41% { transform: translateX(-.6px) rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33% { transform: translateX(.4px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.7%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-football-helmet .la-football-helmet__helmet, .la-football-helmet .la-football-helmet__fx-ball, .la-football-helmet .la-football-helmet__fx-halo { animation: none !important; } }
`

export function FootballHelmetIcon({ size = 24, animate, className, ...props }: FootballHelmetIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-football-helmet-halo-${uid}`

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
      className={`la-football-helmet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path className="la-football-helmet__fx-halo" d="M-5.8 0C-3.6-4.4 3.6-4.4 5.8 0C3.6 4.4-3.6 4.4-5.8 0z" fill="#000" stroke="#000" strokeWidth={2.6} />
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-football-helmet__helmet">
          <path d="M11 13a3 3 0 0 1 3-3h6.577c.632 0 1.107-.582.906-1.181A10 10 0 1 0 4.797 18.936 3.63 3.63 0 0 0 11 16.368z" />
          <path d="M11 14h9a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2 5 5 0 0 1-5-5v-3" />
          <path d="M22 18H10.7" />
          <path d="M7 14h.01" />
        </g>
      </g>
      <path className="la-football-helmet__fx-ball" fillRule="evenodd" fill="currentColor" stroke="none" d="M-5.8 0C-3.6-4.4 3.6-4.4 5.8 0C3.6 4.4-3.6 4.4-5.8 0zM-2.7-.5h1.2v-1h1v1h1v-1h1v1h1.2v1h-1.2v1h-1v-1h-1v1h-1v-1h-1.2z" />
    </svg>
  )
}

export default FootballHelmetIcon
