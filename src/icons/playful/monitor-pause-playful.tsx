import { type SVGProps, useId } from 'react'

export interface MonitorPausePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Coffee break: the screen goes black, a hot mug comes up from below, and the two pause bars float up and turn into
// the steam curling off it; then the mug is empty, the steam straightens out into two bars again and the picture
// comes back. Mug and steam are cut out of the black screen with a mask.
const css = `
.la-monitor-pause-playful .la-monitor-pause-playful__fx-dark { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-pause-playful .la-monitor-pause-playful__fx-mug { opacity: 0; }
.la-monitor-pause-playful .la-monitor-pause-playful__fx-steam0, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam1, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam2, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam3, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam4, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam5, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam6, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam7, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam8, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam9, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam10 { opacity: 0; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__bars, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__bars { animation: la-monitor-pause-playful-bars 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-dark, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-dark { animation: la-monitor-pause-playful-dark 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-mug, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-mug { animation: la-monitor-pause-playful-mug 1.4s both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam0, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam0 { animation: la-monitor-pause-playful-steam0 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam1, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam1 { animation: la-monitor-pause-playful-steam1 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam2, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam2 { animation: la-monitor-pause-playful-steam2 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam3, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam3 { animation: la-monitor-pause-playful-steam3 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam4, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam4 { animation: la-monitor-pause-playful-steam4 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam5, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam5 { animation: la-monitor-pause-playful-steam5 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam6, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam6 { animation: la-monitor-pause-playful-steam6 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam7, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam7 { animation: la-monitor-pause-playful-steam7 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam8, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam8 { animation: la-monitor-pause-playful-steam8 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam9, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam9 { animation: la-monitor-pause-playful-steam9 1.4s steps(1, end) both; }
.la-monitor-pause-playful:hover .la-monitor-pause-playful__fx-steam10, .la-monitor-pause-playful.la-on .la-monitor-pause-playful__fx-steam10 { animation: la-monitor-pause-playful-steam10 1.4s steps(1, end) both; }
@keyframes la-monitor-pause-playful-bars {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.36% { opacity: 0; animation-timing-function: steps(1, end); }
  92.86%, 100% { opacity: 1; }
}
@keyframes la-monitor-pause-playful-dark {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 92.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  99.29% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  99.36%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-monitor-pause-playful-mug {
  0%, 13.57% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.14%, 71.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.43%, 100% { opacity: 1; transform: translateY(9px); }
}
@keyframes la-monitor-pause-playful-steam0 {
  0% { opacity: 1; }
  15.58% { opacity: 0; }
  78.98%, 100% { opacity: 1; }
}
@keyframes la-monitor-pause-playful-steam1 {
  0% { opacity: 0; }
  15.58% { opacity: 1; }
  16.68% { opacity: 0; }
  76.94% { opacity: 1; }
  78.98% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam2 {
  0% { opacity: 0; }
  16.68% { opacity: 1; }
  17.44% { opacity: 0; }
  75.84% { opacity: 1; }
  76.94% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam3 {
  0% { opacity: 0; }
  17.44% { opacity: 1; }
  18.26% { opacity: 0; }
  75.08% { opacity: 1; }
  75.84% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam4 {
  0% { opacity: 0; }
  18.26% { opacity: 1; }
  19.42% { opacity: 0; }
  74.36% { opacity: 1; }
  75.08% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam5 {
  0% { opacity: 0; }
  19.42% { opacity: 1; }
  21.58% { opacity: 0; }
  73.32% { opacity: 1; }
  74.36% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam6 {
  0% { opacity: 0; }
  21.58% { opacity: 1; }
  27.8% { opacity: 0; }
  42.86% { opacity: 1; }
  49.24% { opacity: 0; }
  64.28% { opacity: 1; }
  73.32% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam7 {
  0% { opacity: 0; }
  27.8% { opacity: 1; }
  28.96% { opacity: 0; }
  40.78% { opacity: 1; }
  42.86% { opacity: 0; }
  49.24% { opacity: 1; }
  50.4% { opacity: 0; }
  62.22% { opacity: 1; }
  64.28% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam8 {
  0% { opacity: 0; }
  28.96% { opacity: 1; }
  30.06% { opacity: 0; }
  39.68% { opacity: 1; }
  40.78% { opacity: 0; }
  50.4% { opacity: 1; }
  51.5% { opacity: 0; }
  61.12% { opacity: 1; }
  62.22% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam9 {
  0% { opacity: 0; }
  30.06% { opacity: 1; }
  32.14% { opacity: 0; }
  38.52% { opacity: 1; }
  39.68% { opacity: 0; }
  51.5% { opacity: 1; }
  53.56% { opacity: 0; }
  59.96% { opacity: 1; }
  61.12% { opacity: 0; }
}
@keyframes la-monitor-pause-playful-steam10 {
  0% { opacity: 0; }
  32.14% { opacity: 1; }
  38.52% { opacity: 0; }
  53.56% { opacity: 1; }
  59.96% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pause-playful .la-monitor-pause-playful__bars, .la-monitor-pause-playful .la-monitor-pause-playful__fx-dark, .la-monitor-pause-playful .la-monitor-pause-playful__fx-mug, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam0, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam1, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam2, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam3, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam4, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam5, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam6, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam7, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam8, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam9, .la-monitor-pause-playful .la-monitor-pause-playful__fx-steam10 { animation: none !important; } }
`

export function MonitorPausePlayfulIcon({ size = 24, animate, className, ...props }: MonitorPausePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const breakId = `la-monitor-pause-playful-break-${uid}`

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
      className={`la-monitor-pause-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={breakId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-monitor-pause-playful__fx-steam0" d="M10 13C10 11 10 9 10 7M14 13C14 11 14 9 14 7" />
            <path className="la-monitor-pause-playful__fx-steam1" d="M9.92 12.3C9.63 10.42 10.2 8.58 9.92 6.7M13.82 12.3C13.53 10.42 14.1 8.58 13.82 6.7" />
            <path className="la-monitor-pause-playful__fx-steam2" d="M9.83 11.6C9.27 9.83 10.4 8.17 9.83 6.4M13.63 11.6C13.07 9.83 14.2 8.17 13.63 6.4" />
            <path className="la-monitor-pause-playful__fx-steam3" d="M9.75 10.9C8.9 9.25 10.6 7.75 9.75 6.1M13.45 10.9C12.6 9.25 14.3 7.75 13.45 6.1" />
            <path className="la-monitor-pause-playful__fx-steam4" d="M9.67 10.2C8.53 8.67 10.8 7.33 9.67 5.8M13.27 10.2C12.13 8.67 14.4 7.33 13.27 5.8" />
            <path className="la-monitor-pause-playful__fx-steam5" d="M9.58 9.5C8.17 8.08 11 6.92 9.58 5.5M13.08 9.5C11.67 8.08 14.5 6.92 13.08 5.5" />
            <path className="la-monitor-pause-playful__fx-steam6" d="M9.5 8.8C7.8 7.5 11.2 6.5 9.5 5.2M12.9 8.8C11.2 7.5 14.6 6.5 12.9 5.2" />
            <path className="la-monitor-pause-playful__fx-steam7" d="M9.5 8.8C8.65 7.5 10.35 6.5 9.5 5.2M12.9 8.8C12.05 7.5 13.75 6.5 12.9 5.2" />
            <path className="la-monitor-pause-playful__fx-steam8" d="M9.5 8.8C9.5 7.5 9.5 6.5 9.5 5.2M12.9 8.8C12.9 7.5 12.9 6.5 12.9 5.2" />
            <path className="la-monitor-pause-playful__fx-steam9" d="M9.5 8.8C10.35 7.5 8.65 6.5 9.5 5.2M12.9 8.8C13.75 7.5 12.05 6.5 12.9 5.2" />
            <path className="la-monitor-pause-playful__fx-steam10" d="M9.5 8.8C11.2 7.5 7.8 6.5 9.5 5.2M12.9 8.8C14.6 7.5 11.2 6.5 12.9 5.2" />
            <g className="la-monitor-pause-playful__fx-mug" strokeWidth={1.5}>
              <path d="M14.6 11.6h.9a1.4 1.4 0 0 1 0 2.8h-1" />
              <path className="la-monitor-pause-playful__fx-mug-cup" fill="black" stroke="none" d="M7.6 10.8h7v2.7a2 2 0 0 1-2 2H9.600a2 2 0 0 1-2-2z" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-monitor-pause-playful__bars">
        <path d="M10 13V7" />
        <path d="M14 13V7" />
      </g>
      <g mask={`url(#${breakId})`}>
        <rect className="la-monitor-pause-playful__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorPausePlayfulIcon
