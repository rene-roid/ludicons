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
.la-monitor-x-playful:hover .la-monitor-x-playful__x, .la-monitor-x-playful.la-on .la-monitor-x-playful__x { animation: la-monitor-x-playful-whole 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-eye-l, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-eye-l { animation: la-monitor-x-playful-eye-l-show 1.3s both, la-monitor-x-playful-eye-l 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-eye-r, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-eye-r { animation: la-monitor-x-playful-eye-l-show 1.3s both, la-monitor-x-playful-eye-r 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__fx-dead, .la-monitor-x-playful.la-on .la-monitor-x-playful__fx-dead { animation: la-monitor-x-playful-dead-show 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__set, .la-monitor-x-playful.la-on .la-monitor-x-playful__set { animation: la-monitor-x-playful-knock 1.3s both; }
.la-monitor-x-playful:hover .la-monitor-x-playful__mouth, .la-monitor-x-playful.la-on .la-monitor-x-playful__mouth { animation: la-monitor-x-playful-frown 1.3s both; }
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
  0% { d: path("M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5"); animation-timing-function: linear; }
  3.08% { d: path("M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5"); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  17.69% { d: path("M6 6.9 9.2 10.1M9.2 6.9 6 10.1"); animation-timing-function: linear; }
  75.38% { d: path("M6 6.9 9.2 10.1M9.2 6.9 6 10.1"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08%, 100% { d: path("M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5"); }
}
@keyframes la-monitor-x-playful-eye-r {
  0% { d: path("M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5"); animation-timing-function: linear; }
  3.08% { d: path("M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5"); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  17.69% { d: path("M14.8 6.9 18 10.1M18 6.9 14.8 10.1"); animation-timing-function: linear; }
  75.38% { d: path("M14.8 6.9 18 10.1M18 6.9 14.8 10.1"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.08%, 100% { d: path("M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5"); }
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
  0% { d: path("M9 13.7Q12 13.7 15 13.7"); animation-timing-function: linear; }
  25.38% { d: path("M9 13.7Q12 13.7 15 13.7"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.38%, 100% { d: path("M9 14.3Q12 11.2 15 14.3"); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-x-playful .la-monitor-x-playful__x, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-l, .la-monitor-x-playful .la-monitor-x-playful__fx-eye-r, .la-monitor-x-playful .la-monitor-x-playful__fx-dead, .la-monitor-x-playful .la-monitor-x-playful__set, .la-monitor-x-playful .la-monitor-x-playful__mouth { animation: none !important; } }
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
        </mask>
      </defs>
      <g className="la-monitor-x-playful__set">
        <g className="la-monitor-x-playful__x">
          <path d="m14.5 12.5-5-5" />
          <path d="m9.5 12.5 5-5" />
        </g>
        <path className="la-monitor-x-playful__fx-eye-l" d="M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5" />
        <path className="la-monitor-x-playful__fx-eye-r" d="M9.5 7.5 14.5 12.5M14.5 7.5 9.5 12.5" />
        <path className="la-monitor-x-playful__fx-dead" mask={`url(#la-monitor-x-playful-face-${uid})`} fill="currentColor" stroke="none" d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorXPlayfulIcon
