import { type SVGProps, useId } from 'react'

export interface MonitorStopPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One-armed bandit: the square is pulled up and the reel spins down across the screen, a circle, a triangle, a
// heart, and then it stops dead on the square again with a clunk that knocks the monitor down a pixel, and the
// square lights up.
const css = `
.la-monitor-stop-playful .la-monitor-stop-playful__fx-lit { opacity: 0; transform-box: view-box; transform-origin: 12px -46px; }
.la-monitor-stop-playful .la-monitor-stop-playful__fx-reel { opacity: 0; }
.la-monitor-stop-playful:hover .la-monitor-stop-playful__reel, .la-monitor-stop-playful.la-on .la-monitor-stop-playful__reel { animation: la-monitor-stop-playful-spin 1.25s both; }
.la-monitor-stop-playful:hover .la-monitor-stop-playful__set, .la-monitor-stop-playful.la-on .la-monitor-stop-playful__set { animation: la-monitor-stop-playful-knock 1.25s both; }
.la-monitor-stop-playful:hover .la-monitor-stop-playful__fx-lit, .la-monitor-stop-playful.la-on .la-monitor-stop-playful__fx-lit { animation: la-monitor-stop-playful-light 1.25s both; }
.la-monitor-stop-playful:hover .la-monitor-stop-playful__fx-reel, .la-monitor-stop-playful.la-on .la-monitor-stop-playful__fx-reel { animation: la-monitor-stop-playful-reel-show 1.25s both; }
@keyframes la-monitor-stop-playful-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, .7, .7); }
  21.6% { transform: translate(0px, 14px); animation-timing-function: linear; }
  24% { transform: translate(0px, 14.6px); animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  34.4% { transform: translate(0px, 28px); animation-timing-function: linear; }
  38.4% { transform: translate(0px, 28.6px); animation-timing-function: cubic-bezier(.45, .1, .5, .95); }
  48.8% { transform: translate(0px, 42px); animation-timing-function: linear; }
  52.8% { transform: translate(0px, 42.6px); animation-timing-function: cubic-bezier(.5, .1, .9, .8); }
  63.2% { transform: translate(0px, 56px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-monitor-stop-playful-knock {
  0%, 61% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  65% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-monitor-stop-playful-light {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-monitor-stop-playful-reel-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-stop-playful .la-monitor-stop-playful__reel, .la-monitor-stop-playful .la-monitor-stop-playful__set, .la-monitor-stop-playful .la-monitor-stop-playful__fx-lit, .la-monitor-stop-playful .la-monitor-stop-playful__fx-reel { animation: none !important; } }
`

export function MonitorStopPlayfulIcon({ size = 24, animate, className, ...props }: MonitorStopPlayfulIconProps) {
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
      className={`la-monitor-stop-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-monitor-stop-playful-screen-${uid}`}>
          <path d="M3 3h18v14H3z" />
        </clipPath>
      </defs>
      <g className="la-monitor-stop-playful__set">
        <path d="M12 17v4" />
        <path d="M8 21h8" />
        <g clipPath={`url(#la-monitor-stop-playful-screen-${uid})`}>
          <g className="la-monitor-stop-playful__reel">
            <rect x="9" y="7" width="6" height="6" rx="1" />
            <g>
              <circle className="la-monitor-stop-playful__fx-reel" cx="12" cy="-4" r="3.3" />
              <path className="la-monitor-stop-playful__fx-reel" d="M9.6-20.8a.7.7 0 0 1 1-.6l5 2.8a.7.7 0 0 1 0 1.2l-5 2.8a.7.7 0 0 1-1-.6z" />
              <path className="la-monitor-stop-playful__fx-reel" fill="currentColor" d="M12-28.8C10.4-30 8.7-31.3 8.7-33A1.8 1.8 0 0 1 12-34 1.8 1.8 0 0 1 15.3-33C15.3-31.3 13.6-30 12-28.8z" />
              <rect className="la-monitor-stop-playful__fx-lit" x="9" y="-49" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
              <rect className="la-monitor-stop-playful__fx-reel" x="9" y="-49" width="6" height="6" rx="1" />
            </g>
          </g>
        </g>
        <rect x="2" y="3" width="20" height="14" rx="2" />
      </g>
    </svg>
  )
}

export default MonitorStopPlayfulIcon
