import { type SVGProps, useId } from 'react'

export interface MonitorDotPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A round of breakout: the black closes in from all sides until only the dot is left, a white ball; it drops off the bat, into the
// bricks and back again, one, two, three, until the wall is gone; then it flies home and the light spreads out from it again.
// Bat, ball and bricks are cut out of the black screen with a mask, and so is the light.
const css = `
.la-monitor-dot-playful .la-monitor-dot-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 19px 6px; }
.la-monitor-dot-playful .la-monitor-dot-playful__fx-frame, .la-monitor-dot-playful .la-monitor-dot-playful__fx-dark, .la-monitor-dot-playful .la-monitor-dot-playful__fx-bat { opacity: 0; }
.la-monitor-dot-playful .la-monitor-dot-playful__dot { transform-box: fill-box; transform-origin: center; }
.la-monitor-dot-playful .la-monitor-dot-playful__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__fx-frame, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__fx-frame, .la-monitor-dot-playful:hover .la-monitor-dot-playful__fx-dark, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__fx-dark { animation: la-monitor-dot-playful-frame 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__dot, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__dot { animation: la-monitor-dot-playful-dot 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__fx-ball, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__fx-ball { animation: la-monitor-dot-playful-ball 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__fx-bat, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__fx-bat { animation: la-monitor-dot-playful-bat 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__b1, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__b1 { animation: la-monitor-dot-playful-b1 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__b2, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__b2 { animation: la-monitor-dot-playful-b2 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__b3, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__b3 { animation: la-monitor-dot-playful-b3 1.35s both; }
.la-monitor-dot-playful:hover .la-monitor-dot-playful__hole, .la-monitor-dot-playful.la-on .la-monitor-dot-playful__hole { animation: la-monitor-dot-playful-hole 1.35s both; }
@keyframes la-monitor-dot-playful-frame {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  90.44%, 100% { opacity: 0; }
}
@keyframes la-monitor-dot-playful-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.15%, 73.33% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.59%, 100% { transform: none; }
}
@keyframes la-monitor-dot-playful-ball {
  0% { opacity: 0; transform: translate(19px, 6px); animation-timing-function: steps(1, end); }
  7.41% { opacity: 1; transform: translate(19px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.48% { opacity: 1; transform: translate(15.2px, 12px); animation-timing-function: linear; }
  28.89% { opacity: 1; transform: translate(10.2px, 8.7px); animation-timing-function: linear; }
  36.3% { opacity: 1; transform: translate(7px, 12px); animation-timing-function: linear; }
  43.7% { opacity: 1; transform: translate(5.4px, 8.7px); animation-timing-function: linear; }
  51.11% { opacity: 1; transform: translate(8.6px, 12px); animation-timing-function: linear; }
  58.52% { opacity: 1; transform: translate(14.2px, 8.7px); animation-timing-function: linear; }
  68.89% { opacity: 1; transform: translate(19px, 6px); animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; transform: translate(19px, 6px); }
}
@keyframes la-monitor-dot-playful-bat {
  0%, 10.37% { opacity: 1; transform: translateX(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.48% { opacity: 1; transform: translateX(12.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.3% { opacity: 1; transform: translateX(4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.11% { opacity: 1; transform: translateX(6.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.93%, 100% { opacity: 1; transform: translateX(9.5px); }
}
@keyframes la-monitor-dot-playful-b1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43.7% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-monitor-dot-playful-b2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28.89% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-monitor-dot-playful-b3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  58.52% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-monitor-dot-playful-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  9.63% { transform: scale(.07); animation-timing-function: steps(1, end); }
  9.7% { transform: scale(0); animation-timing-function: steps(1, end); }
  70.37% { transform: scale(.07); animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  90.37%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-dot-playful .la-monitor-dot-playful__hole, .la-monitor-dot-playful .la-monitor-dot-playful__fx-frame, .la-monitor-dot-playful .la-monitor-dot-playful__fx-dark, .la-monitor-dot-playful .la-monitor-dot-playful__dot, .la-monitor-dot-playful .la-monitor-dot-playful__fx-ball, .la-monitor-dot-playful .la-monitor-dot-playful__fx-bat, .la-monitor-dot-playful .la-monitor-dot-playful__b1, .la-monitor-dot-playful .la-monitor-dot-playful__b2, .la-monitor-dot-playful .la-monitor-dot-playful__b3 { animation: none !important; } }
`

export function MonitorDotPlayfulIcon({ size = 24, animate, className, ...props }: MonitorDotPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gameId = `la-monitor-dot-playful-game-${uid}`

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
      className={`la-monitor-dot-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gameId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g fill="black" stroke="none">
            <path className="la-monitor-dot-playful__b1" d="M3.8 4.9h3.4v2.2H3.8z" />
            <path className="la-monitor-dot-playful__b2" d="M8.3 4.9h3.4v2.2H8.3z" />
            <path className="la-monitor-dot-playful__b3" d="M12.8 4.9h3.4v2.2h-3.4z" />
            <rect className="la-monitor-dot-playful__fx-bat" y="13.7" width="5.5" height="1.8" rx=".5" />
            <circle className="la-monitor-dot-playful__fx-ball" r="1.7" />
            <circle className="la-monitor-dot-playful__hole" cx="19" cy="6" r="24" />
          </g>
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path d="M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693" />
      <path d="M8 21h8" />
      <g mask={`url(#${gameId})`}>
        <rect className="la-monitor-dot-playful__fx-frame" x="2" y="3" width="20" height="14" rx="2" />
        <rect className="la-monitor-dot-playful__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <circle className="la-monitor-dot-playful__dot" cx="19" cy="6" r="3" />
    </svg>
  )
}

export default MonitorDotPlayfulIcon
