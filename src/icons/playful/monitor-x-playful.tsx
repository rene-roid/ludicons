import { type SVGProps, useId } from 'react'

export interface MonitorXPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crashed: the x splits in two, the two halves draw apart into a pair of eyes and the screen goes black on a white
// knocked-out face, x x and a frown; then it is restarted, and the eyes rush back together and slam into one x,
// knocking the monitor down a pixel.
const css = `
.la-monitor-x-playful .la-monitor-x-playful__fx-eye-l, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-r { opacity: 0; }
.la-monitor-x-playful .la-monitor-x-playful__fx-dead { opacity: 0; }
.la-monitor-x-playful .la-monitor-x-playful__fx-flat { opacity: 0; }
.la-monitor-x-playful .la-monitor-x-playful__fx-half { opacity: 0; }
.la-monitor-x-playful:hover .la-monitor-x-playful__x, .la-monitor-x-playful.la-on .la-monitor-x-playful__x { animation: la-monitor-x-playful-whole 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-eye-l, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-eye-l { animation: la-monitor-x-playful-eye-l-show 1.3s both, la-monitor-x-playful-eye-l 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-eye-r, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-eye-r { animation: la-monitor-x-playful-eye-l-show 1.3s both, la-monitor-x-playful-eye-r 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-dead, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-dead { animation: la-monitor-x-playful-dead-show 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__set, .la-monitor-x-playful.la-on .la-monitor-x-playful__set { animation: la-monitor-x-playful-knock 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__mouth, .la-monitor-x-playful.la-on .la-monitor-x-playful__mouth { animation: la-monitor-x-playful-frown 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-eye-l-arm, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-eye-l-arm { animation: la-monitor-x-playful-arm 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-eye-r-arm, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-eye-r-arm { animation: la-monitor-x-playful-arm 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-flat, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-flat { animation: la-monitor-x-playful-flat 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-half, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-half { animation: la-monitor-x-playful-half 1.3s both; }
@keyframes la-monitor-x-playful-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.08% { opacity: 0; animation-timing-function: steps(1, end); }
  83.08%, 100% { opacity: 1; }
}
@keyframes la-monitor-x-playful-eye-l-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; animation-timing-function: steps(1, end); }
  19.23% { opacity: 0; animation-timing-function: steps(1, end); }
  75.38% { opacity: 1; animation-timing-function: steps(1, end); }
  83.08%, 100% { opacity: 0; }
}
@keyframes la-monitor-x-playful-eye-l {
  0%, 3.08% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  17.69%, 75.38% { transform: translate(-4.4px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08%, 100% { transform: none; }
}
@keyframes la-monitor-x-playful-eye-r {
  0%, 3.08% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  17.69%, 75.38% { transform: translate(4.4px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08%, 100% { transform: none; }
}
@keyframes la-monitor-x-playful-dead-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.23% { opacity: 1; animation-timing-function: steps(1, end); }
  75.38%, 100% { opacity: 0; }
}
@keyframes la-monitor-x-playful-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  19.23% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  26.15% { transform: none; animation-timing-function: steps(1, end); }
  83.08% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  90%, 100% { transform: none; }
}
@keyframes la-monitor-x-playful-frown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 1; }
}
@keyframes la-monitor-x-playful-arm {
  0%, 3.08% { stroke-dasharray: 7.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  17.69%, 75.38% { stroke-dasharray: 4.53 9; stroke-dashoffset: -1.27; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08%, 100% { stroke-dasharray: 7.2 9; stroke-dashoffset: 0; }
}
@keyframes la-monitor-x-playful-flat {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  27%, 100% { opacity: 0; }
}
@keyframes la-monitor-x-playful-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-x-playful .la-monitor-x-playful__x, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-l, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-r, .la-monitor-x-playful .la-monitor-x-playful__fx-dead, .la-monitor-x-playful .la-monitor-x-playful__set, .la-monitor-x-playful .la-monitor-x-playful__mouth, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-l-arm, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-r-arm, .la-monitor-x-playful .la-monitor-x-playful__fx-flat, .la-monitor-x-playful .la-monitor-x-playful__fx-half { animation: none !important; } }
`

export function MonitorXPlayfulIcon({ size = 24, animate, className, ...props }: MonitorXPlayfulIconProps) {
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
      className={`la-monitor-x-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-monitor-x-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path stroke="#000" strokeWidth="1.9" d="M6 6.9 9.2 10.1M9.2 6.9 6 10.1M14.8 6.9 18 10.1M18 6.9 14.8 10.1" />
          <path className="la-monitor-x-playful__mouth" stroke="#000" strokeWidth="1.9" d="M9 14.3Q12 11.2 15 14.3" />
          <path className="la-monitor-x-playful__fx-flat" stroke="#000" strokeWidth="1.9" d="M9 13.7h6" />
          <path className="la-monitor-x-playful__fx-half" stroke="#000" strokeWidth="1.9" d="M9 14Q12 12.4 15 14" />
        </mask>
      </defs>
      <g className="la-monitor-x-playful__set">
        <g className="la-monitor-x-playful__x">
          <path d="m14.5 12.5-5-5" />
          <path d="m9.5 12.5 5-5" />
        </g>
        <g className="la-monitor-x-playful__fx-eye-l">
          <path className="la-monitor-x-playful__fx-eye-l-arm" d="m9.5 7.5 5 5" />
          <path className="la-monitor-x-playful__fx-eye-l-arm" d="m14.5 7.5-5 5" />
        </g>
        <g className="la-monitor-x-playful__fx-eye-r">
          <path className="la-monitor-x-playful__fx-eye-r-arm" d="m9.5 7.5 5 5" />
          <path className="la-monitor-x-playful__fx-eye-r-arm" d="m14.5 7.5-5 5" />
        </g>
        <path className="la-monitor-x-playful__fx-dead" mask={`url(#la-monitor-x-playful-face-${uid})`} fill="currentColor" stroke="none" d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorXPlayfulIcon
