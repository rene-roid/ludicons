import { type SVGProps, useId } from 'react'

export interface CircleFadingPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, now playing: the progress ring goes round once while the triangle fills up behind it from its flat side; as
// the ring stops, the solid triangle gives a kick the way it points and the ink runs out through its tip.
const css = `
.la-circle-fading-play .la-circle-fading-play__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-play .la-circle-fading-play__fx-fill { opacity: 0; }
.la-circle-fading-play:hover .la-circle-fading-play__ring, .la-circle-fading-play.la-on .la-circle-fading-play__ring { animation: la-circle-fading-play-ring 1.05s both; }
.la-circle-fading-play:hover .la-circle-fading-play__fx-fill, .la-circle-fading-play.la-on .la-circle-fading-play__fx-fill { animation: la-circle-fading-play-fill 1.05s both; }
.la-circle-fading-play:hover .la-circle-fading-play__play, .la-circle-fading-play.la-on .la-circle-fading-play__play { animation: la-circle-fading-play-play 1.05s both; }
@keyframes la-circle-fading-play-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  72.38% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  72.57%, 100% { transform: none; }
}
@keyframes la-circle-fading-play-fill {
  0% { opacity: 1; transform: translate(-9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  53.33%, 70.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14% { opacity: 1; transform: translate(9px, 0px); animation-timing-function: steps(1, end); }
  97.33%, 100% { opacity: 0; transform: translate(9px, 0px); }
}
@keyframes la-circle-fading-play-play {
  0%, 49.52% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.86% { transform: translate(1.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-play .la-circle-fading-play__ring, .la-circle-fading-play .la-circle-fading-play__fx-fill, .la-circle-fading-play .la-circle-fading-play__play { animation: none !important; } }
`

export function CircleFadingPlayIcon({ size = 24, animate, className, ...props }: CircleFadingPlayIconProps) {
  const id = `la-circle-fading-play-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-fading-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-inside`}>
          <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
        </clipPath>
      </defs>
      <g className="la-circle-fading-play__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g className="la-circle-fading-play__play">
        <g clipPath={`url(#${id}-inside)`}>
          <rect className="la-circle-fading-play__fx-fill" x="8" y="7" width="9" height="10" fill="currentColor" stroke="none" />
        </g>
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
    </svg>
  )
}

export default CircleFadingPlayIcon
