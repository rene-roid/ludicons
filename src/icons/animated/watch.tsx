import { type SVGProps, useId } from 'react'

export interface WatchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Smartwatch: the hands run round and the display comes on, black, with a heart in it: it takes your pulse, three
// beats, buzzing on your wrist with each one; then it goes back to telling the time.
const css = `
.la-watch .la-watch__fx-hands-minute, .la-watch .la-watch__fx-hands-hour { transform-box: view-box; transform-origin: 12px 12.2px; }
.la-watch .la-watch__fx-display-disc { transform-box: view-box; transform-origin: 12px 12px; }
.la-watch .la-watch__fx-display-heart { transform-box: view-box; transform-origin: 0 0; }
.la-watch .la-watch__fx-hands { opacity: 0; }
.la-watch .la-watch__fx-display { opacity: 0; }
.la-watch .la-watch__fx-buzz { opacity: 0; }
.la-watch:hover .la-watch__hands, .la-watch.la-on .la-watch__hands { animation: la-watch-hands-hide 1.2s both; }
.la-watch:hover .la-watch__fx-hands, .la-watch.la-on .la-watch__fx-hands { animation: la-watch-hands-show 1.2s both; }
.la-watch:hover .la-watch__fx-hands-minute, .la-watch.la-on .la-watch__fx-hands-minute { animation: la-watch-minute 1.2s both; }
.la-watch:hover .la-watch__fx-hands-hour, .la-watch.la-on .la-watch__fx-hands-hour { animation: la-watch-hour 1.2s both; }
.la-watch:hover .la-watch__fx-display-disc, .la-watch.la-on .la-watch__fx-display-disc { animation: la-watch-display 1.2s both; }
.la-watch:hover .la-watch__fx-display, .la-watch.la-on .la-watch__fx-display { animation: la-watch-display-show 1.2s both; }
.la-watch:hover .la-watch__fx-display-heart, .la-watch.la-on .la-watch__fx-display-heart { animation: la-watch-beat 1.2s both; }
.la-watch:hover .la-watch__fx-buzz, .la-watch.la-on .la-watch__fx-buzz { animation: la-watch-buzz-show 1.2s both; }
@keyframes la-watch-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.08% { opacity: 0; animation-timing-function: steps(1, end); }
  98.33%, 100% { opacity: 1; }
}
@keyframes la-watch-hands-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; animation-timing-function: steps(1, end); }
  21% { opacity: 0; animation-timing-function: steps(1, end); }
  76.17% { opacity: 1; animation-timing-function: steps(1, end); }
  98.33%, 100% { opacity: 0; }
}
@keyframes la-watch-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  21.67% { transform: rotate(540deg); animation-timing-function: linear; }
  75% { transform: rotate(540deg); animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  98.33%, 100% { transform: rotate(1080deg); }
}
@keyframes la-watch-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  21.67% { transform: rotate(180deg); animation-timing-function: linear; }
  75% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  98.33%, 100% { transform: rotate(360deg); }
}
@keyframes la-watch-display {
  0% { transform: scale(.1); animation-timing-function: linear; }
  14.17% { transform: scale(.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { transform: none; animation-timing-function: linear; }
  76.25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: scale(.1); }
}
@keyframes la-watch-display-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.17% { opacity: 1; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; }
}
@keyframes la-watch-beat {
  0% { opacity: 0; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: steps(1, end); }
  21.08% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: linear; }
  26.67% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: translate(12px, 12.2px) scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: steps(1, end); }
  44.17% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.33% { opacity: 1; transform: translate(12px, 12.2px) scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { opacity: 1; transform: translate(12px, 12.2px) scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.83% { opacity: 1; transform: translate(12px, 12.2px) scale(0.8); animation-timing-function: steps(1, end); }
  76.08%, 100% { opacity: 0; transform: translate(12px, 12.2px) scale(0.8); }
}
@keyframes la-watch-buzz-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; animation-timing-function: steps(1, end); }
  36.25% { opacity: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; animation-timing-function: steps(1, end); }
  53.75% { opacity: 0; animation-timing-function: steps(1, end); }
  62.5% { opacity: 1; animation-timing-function: steps(1, end); }
  71.25%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-watch .la-watch__hands, .la-watch .la-watch__fx-hands, .la-watch .la-watch__fx-hands-minute, .la-watch .la-watch__fx-hands-hour, .la-watch .la-watch__fx-display-disc, .la-watch .la-watch__fx-display, .la-watch .la-watch__fx-display-heart, .la-watch .la-watch__fx-buzz { animation: none !important; } }
`

export function WatchIcon({ size = 24, animate, className, ...props }: WatchIconProps) {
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
      className={`la-watch${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-watch-heart-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-watch__fx-display-heart" fill="#000" stroke="none" d="M0 4.1C-2.6 2.2-4.2.6-4.2-1.3A2.3 2.3 0 0 1 0-2.4 2.3 2.3 0 0 1 4.2-1.3C4.2.6 2.6 2.2 0 4.1z" />
        </mask>
      </defs>
      <path className="la-watch__hands" d="M12 10v2.2l1.6 1" />
      <g className="la-watch__fx-hands">
        <path className="la-watch__fx-hands-minute" d="M12 10v2.2" />
        <path className="la-watch__fx-hands-hour" d="M12 12.2l1.6 1" />
      </g>
      <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
      <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
      <circle cx="12" cy="12" r="6" />
      <g className="la-watch__fx-display" mask={`url(#la-watch-heart-${uid})`}>
        <circle className="la-watch__fx-display-disc" cx="12" cy="12" r="6.5" fill="currentColor" stroke="none" />
      </g>
      <path className="la-watch__fx-buzz" d="M2.9 8.7a9.7 9.7 0 0 0 0 6.6M21.1 8.7a9.7 9.7 0 0 1 0 6.6" />
    </svg>
  )
}

export default WatchIcon
