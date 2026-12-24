import { type SVGProps, useId } from 'react'

export interface WallpaperIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New wallpaper, taken at its word: a fat roll of paper is rolled out down the screen and pastes hearts over the old
// picture; it stands there a moment, then the roll goes back up and the mountains are there again.
const css = `
.la-wallpaper .la-wallpaper__fx-roll-in { transform-box: view-box; transform-origin: 12px 3px; }
.la-wallpaper .la-wallpaper__fx-roll { opacity: 0; }
.la-wallpaper .la-wallpaper__fx-display-hearts { opacity: 0; }
.la-wallpaper:hover .la-wallpaper__fx-roll-move, .la-wallpaper.la-on .la-wallpaper__fx-roll-move { animation: la-wallpaper-roll 1.2s both; }
.la-wallpaper:hover .la-wallpaper__paste, .la-wallpaper.la-on .la-wallpaper__paste { animation: la-wallpaper-roll 1.2s both; }
.la-wallpaper:hover .la-wallpaper__scene-edge, .la-wallpaper.la-on .la-wallpaper__scene-edge { animation: la-wallpaper-roll 1.2s both; }
.la-wallpaper:hover .la-wallpaper__fx-roll-in, .la-wallpaper.la-on .la-wallpaper__fx-roll-in { animation: la-wallpaper-roll-in 1.2s both; }
.la-wallpaper:hover .la-wallpaper__fx-roll, .la-wallpaper.la-on .la-wallpaper__fx-roll { animation: la-wallpaper-roll-show 1.2s both; }
.la-wallpaper:hover .la-wallpaper__fx-display-hearts, .la-wallpaper.la-on .la-wallpaper__fx-display-hearts { animation: la-wallpaper-display-hearts-show 1.2s both; }
.la-wallpaper:hover .la-wallpaper__screen, .la-wallpaper.la-on .la-wallpaper__screen { animation: la-wallpaper-knock 1.2s both; }
@keyframes la-wallpaper-roll {
  0% { transform: none; animation-timing-function: linear; }
  7.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5% { transform: translate(0px, 14px); animation-timing-function: linear; }
  63.33% { transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-wallpaper-roll-in {
  0% { transform: scale(.3, 1); animation-timing-function: linear; }
  0.08% { transform: scale(.3, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: none; animation-timing-function: linear; }
  90.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  97.5%, 100% { transform: scale(.3, 1); }
}
@keyframes la-wallpaper-roll-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.17% { opacity: 1; animation-timing-function: steps(1, end); }
  97.58%, 100% { opacity: 0; }
}
@keyframes la-wallpaper-display-hearts-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.67% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-wallpaper-knock {
  0% { transform: none; animation-timing-function: linear; }
  35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wallpaper .la-wallpaper__fx-roll-move, .la-wallpaper .la-wallpaper__paste, .la-wallpaper .la-wallpaper__scene-edge, .la-wallpaper .la-wallpaper__fx-roll-in, .la-wallpaper .la-wallpaper__fx-roll, .la-wallpaper .la-wallpaper__fx-display-hearts, .la-wallpaper .la-wallpaper__screen { animation: none !important; } }
`

export function WallpaperIcon({ size = 24, animate, className, ...props }: WallpaperIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-wallpaper${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-wallpaper-pasted-${uid}`}>
          <path className="la-wallpaper__paste" d="M2-14h20V3H2z" />
        </clipPath>
        <clipPath id={`la-wallpaper-old-${uid}`}>
          <path className="la-wallpaper__scene-edge" d="M0 3h24v24H0z" />
        </clipPath>
      </defs>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <g className="la-wallpaper__screen">
        <g clipPath={`url(#la-wallpaper-old-${uid})`}>
          <path d="m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15" />
          <circle cx="8" cy="9" r="2" />
        </g>
        <g clipPath={`url(#la-wallpaper-pasted-${uid})`}>
          <g className="la-wallpaper__fx-display-hearts" fill="currentColor" stroke="none">
            <path className="la-wallpaper__fx-display-hearts-one" d="M0 2.2C-1.5 1.1-2.4.2-2.4-.9A1.25 1.25 0 0 1 0-1.4 1.25 1.25 0 0 1 2.4-.9C2.4.2 1.5 1.1 0 2.2z" transform="translate(6.6 7.2)" />
            <path className="la-wallpaper__fx-display-hearts-one" d="M0 2.2C-1.5 1.1-2.4.2-2.4-.9A1.25 1.25 0 0 1 0-1.4 1.25 1.25 0 0 1 2.4-.9C2.4.2 1.5 1.1 0 2.2z" transform="translate(12 7.2)" />
            <path className="la-wallpaper__fx-display-hearts-one" d="M0 2.2C-1.5 1.1-2.4.2-2.4-.9A1.25 1.25 0 0 1 0-1.4 1.25 1.25 0 0 1 2.4-.9C2.4.2 1.5 1.1 0 2.2z" transform="translate(17.4 7.2)" />
            <path className="la-wallpaper__fx-display-hearts-one" d="M0 2.2C-1.5 1.1-2.4.2-2.4-.9A1.25 1.25 0 0 1 0-1.4 1.25 1.25 0 0 1 2.4-.9C2.4.2 1.5 1.1 0 2.2z" transform="translate(9.3 11.9)" />
            <path className="la-wallpaper__fx-display-hearts-one" d="M0 2.2C-1.5 1.1-2.4.2-2.4-.9A1.25 1.25 0 0 1 0-1.4 1.25 1.25 0 0 1 2.4-.9C2.4.2 1.5 1.1 0 2.2z" transform="translate(14.7 11.9)" />
          </g>
        </g>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <g className="la-wallpaper__fx-roll">
          <g className="la-wallpaper__fx-roll-move">
            <g className="la-wallpaper__fx-roll-in">
              <path className="la-wallpaper__fx-roll-rod" strokeWidth={2} d="M1.2 3h21.6" />
              <path className="la-wallpaper__fx-roll-paper" fill="currentColor" strokeWidth={1} d="M3.5 1.2h17v3.6h-17z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default WallpaperIcon
