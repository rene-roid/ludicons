import { type SVGProps, useId } from 'react'

export interface ShovelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One clean dig: the shovel is drawn back as the ground comes up, is driven into it, and is lifted out again with
// its blade full of earth, which slides off as it comes to rest.
const css = `
.la-shovel .la-shovel__fx-earth { opacity: 0; transform-box: view-box; transform-origin: 12px 23px; }
.la-shovel .la-shovel__fx-load { opacity: 0; }
.la-shovel:hover .la-shovel__shovel, .la-shovel.la-on .la-shovel__shovel { animation: la-shovel-shovel 1.1s both; }
.la-shovel:hover .la-shovel__ground, .la-shovel.la-on .la-shovel__ground { animation: la-shovel-ground 1.1s both; }
.la-shovel:hover .la-shovel__fx-earth, .la-shovel.la-on .la-shovel__fx-earth { animation: la-shovel-fx-earth 1.1s both; }
.la-shovel:hover .la-shovel__fx-load, .la-shovel.la-on .la-shovel__fx-load { animation: la-shovel-fx-load 1.1s both; }
.la-shovel:hover .la-shovel__level, .la-shovel.la-on .la-shovel__level { animation: la-shovel-level 1.1s both; }
@keyframes la-shovel-shovel {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.27% { transform: translate(0.9px, -0.9px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  27.27%, 32.73% { transform: translate(-1.6px, 2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.55% { transform: translate(0.9px, -0.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.18%, 100% { transform: none; }
}
@keyframes la-shovel-ground {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45%, 39.09% { transform: translate(0px, -3.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.09%, 100% { transform: none; }
}
@keyframes la-shovel-fx-earth {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45%, 39.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.09% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-shovel-fx-load {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; animation-timing-function: steps(1, end); }
  96.36%, 100% { opacity: 0; }
}
@keyframes la-shovel-level {
  0%, 63.64% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.45% { transform: translate(-9px, 9px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shovel .la-shovel__shovel, .la-shovel .la-shovel__ground, .la-shovel .la-shovel__fx-earth, .la-shovel .la-shovel__fx-load, .la-shovel .la-shovel__level { animation: none !important; } }
`

export function ShovelIcon({ size = 24, animate, className, ...props }: ShovelIconProps) {
  const id = `la-shovel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shovel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ground`} maskUnits="userSpaceOnUse" x="-8" y="-10" width="44" height="44">
          <rect className="la-shovel__ground" x="-8" y="-20" width="44" height="43" fill="#fff" stroke="none" />
        </mask>
        <clipPath id={`${id}-level`}>
          <path className="la-shovel__level" d="M-2 8.5 17.5 28H-2z" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}-ground)`}>
        <g className="la-shovel__shovel">
          <path d="M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z" />
          <path d="M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z" />
          <path d="m9 15 7.879-7.878" />
          <g clipPath={`url(#${id}-level)`}>
            <path className="la-shovel__fx-load" fill="currentColor" stroke="none" d="M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z" />
          </g>
        </g>
      </g>
      <rect className="la-shovel__fx-earth" x="1" y="19.4" width="22" height="3.6" rx="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ShovelIcon
