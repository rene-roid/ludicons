import { type SVGProps, useId } from 'react'

export interface TheaterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curtain up: the two curtains sweep shut across the stage and part again, and there it stands, the star of the show. It
// leaps up with a twirl, ta-da! The front row jumps out of its seats, and the star drops out of sight through the
// trapdoor.
const css = `
.la-theater .la-theater__fx-left { transform-box: view-box; transform-origin: 1px 2px; }
.la-theater .la-theater__fx-right { transform-box: view-box; transform-origin: 23px 2px; }
.la-theater .la-theater__fx-star { transform-box: view-box; transform-origin: 12px 10.2px; }
.la-theater .la-theater__fx-left, .la-theater .la-theater__fx-right, .la-theater .la-theater__fx-star { opacity: 0; }
.la-theater:hover .la-theater__fx-left, .la-theater.la-on .la-theater__fx-left { animation: la-theater-fx-left 1.2s both; }
.la-theater:hover .la-theater__fx-right, .la-theater.la-on .la-theater__fx-right { animation: la-theater-fx-left 1.2s both; }
.la-theater:hover .la-theater__fx-star, .la-theater.la-on .la-theater__fx-star { animation: la-theater-fx-star 1.2s both; }
.la-theater:hover .la-theater__seat-0, .la-theater.la-on .la-theater__seat-0 { animation: la-theater-seat-0 1.2s both; }
.la-theater:hover .la-theater__seat-1, .la-theater.la-on .la-theater__seat-1 { animation: la-theater-seat-1 1.2s both; }
@keyframes la-theater-fx-left {
  0% { opacity: 0; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: scaleX(.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17%, 25.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { opacity: 1; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  40.92%, 100% { opacity: 0; transform: scaleX(.3); }
}
@keyframes la-theater-fx-star {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22.5%, 45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { opacity: 1; transform: translateY(-1.9px) rotate(72deg); animation-timing-function: ease-in; }
  67.5%, 75% { opacity: 1; transform: rotate(144deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67% { opacity: 1; transform: translateY(9px) rotate(144deg); animation-timing-function: steps(1, end); }
  86.75%, 100% { opacity: 0; transform: translateY(9px) rotate(144deg); }
}
@keyframes la-theater-seat-0 {
  0%, 50.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: translateY(-1.5px); animation-timing-function: ease-in; }
  64.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83% { transform: translateY(-1.5px); animation-timing-function: ease-in; }
  77.5%, 100% { transform: none; }
}
@keyframes la-theater-seat-1 {
  0%, 55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: translateY(-1.5px); animation-timing-function: ease-in; }
  68.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: translateY(-1.5px); animation-timing-function: ease-in; }
  81.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-theater .la-theater__fx-left, .la-theater .la-theater__fx-right, .la-theater .la-theater__fx-star, .la-theater .la-theater__seat-0, .la-theater .la-theater__seat-1 { animation: none !important; } }
`

export function TheaterIcon({ size = 24, animate, className, ...props }: TheaterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stageId = `la-theater-stage-${uid}`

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
      className={`la-theater${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={stageId}>
          <path d="M0 0h24v14H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${stageId})`}>
        <path className="la-theater__fx-star" fill="currentColor" strokeWidth={1} d="M12.00 7.10L12.85 9.03L14.95 9.24L13.38 10.65L13.82 12.71L12.00 11.65L10.18 12.71L10.62 10.65L9.05 9.24L11.15 9.03Z" />
      </g>
      <path d="M2 10s3-3 3-8" />
      <path d="M22 10s-3-3-3-8" />
      <path d="M10 2c0 4.4-3.6 8-8 8" />
      <path d="M14 2c0 4.4 3.6 8 8 8" />
      <path d="M2 10s2 2 2 5" />
      <path d="M22 10s-2 2-2 5" />
      <path d="M8 15h8" />
      <path className="la-theater__seat-0" d="M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
      <path className="la-theater__seat-1" d="M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
      <path className="la-theater__fx-left" fill="currentColor" stroke="none" d="M1 1h10.6v11.4q-1.8 1.4-3.5 0-1.7 1.4-3.5 0-1.8 1.4-3.6 0Z" />
      <path className="la-theater__fx-right" fill="currentColor" stroke="none" d="M23 1H12.4v11.4q1.8 1.4 3.5 0 1.7 1.4 3.5 0 1.8 1.4 3.6 0Z" />
    </svg>
  )
}

export default TheaterIcon
