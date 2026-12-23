import { type SVGProps } from 'react'

export interface CreativeCommonsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The terms of the licence, told by its own badges: use it, but credit the person (the BY figure hops into the
// ring), and share it alike (the SA arrow runs a full lap round); then it is signed CC again.
const css = `
.la-creative-commons .la-creative-commons__fx-by, .la-creative-commons .la-creative-commons__fx-share { opacity: 0; }
.la-creative-commons .la-creative-commons__cc, .la-creative-commons .la-creative-commons__fx-share { transform-box: view-box; transform-origin: 12px 12px; }
.la-creative-commons .la-creative-commons__fx-by { transform-box: view-box; transform-origin: 12px 20px; }
.la-creative-commons:hover .la-creative-commons__cc, .la-creative-commons.la-on .la-creative-commons__cc { animation: la-creative-commons-cc 1.2s both; }
.la-creative-commons:hover .la-creative-commons__fx-by, .la-creative-commons.la-on .la-creative-commons__fx-by { animation: la-creative-commons-fx-by 1.2s both; }
.la-creative-commons:hover .la-creative-commons__fx-share, .la-creative-commons.la-on .la-creative-commons__fx-share { animation: la-creative-commons-fx-share 1.2s both; }
@keyframes la-creative-commons-cc {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  9.25% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-creative-commons-fx-by {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.75% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-creative-commons-fx-share {
  0% { opacity: 0; transform: rotate(70deg) scale(.7); animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; transform: rotate(70deg) scale(.7); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  73.33% { opacity: 1; transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  80% { opacity: 0; transform: rotate(-360deg); }
  100% { opacity: 0; transform: rotate(-360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-creative-commons .la-creative-commons__cc, .la-creative-commons .la-creative-commons__fx-by, .la-creative-commons .la-creative-commons__fx-share { animation: none !important; } }
`

export function CreativeCommonsIcon({ size = 24, animate, className, ...props }: CreativeCommonsIconProps) {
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
      className={`la-creative-commons${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-creative-commons__cc">
        <path d="M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
        <path d="M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" />
      </g>
      <path className="la-creative-commons__fx-by" fill="currentColor" stroke="none" d="M9.9 7.2a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0-4.2 0zM10 10.2h4a1.6 1.6 0 0 1 1.6 1.6v3a.6.6 0 0 1-.6.6h-.8v3.2a.8.8 0 0 1-.8.8h-2.8a.8.8 0 0 1-.8-.8v-3.2H9a.6.6 0 0 1-.6-.6v-3a1.6 1.6 0 0 1 1.6-1.6z" />
      <g className="la-creative-commons__fx-share">
        <path className="la-creative-commons__fx-share-loop" strokeWidth={2.2} d="M8.3 15.4a5 5 0 1 0-1.2-4.4" />
        <path className="la-creative-commons__fx-share-head" fill="currentColor" strokeWidth={1.4} d="M4.9 10.2h4.4L7.1 12.8z" />
      </g>
    </svg>
  )
}

export default CreativeCommonsIcon
