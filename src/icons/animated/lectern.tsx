import { type SVGProps, useId } from 'react'

export interface LecternIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is this thing on? A nervous little speaker peeks over the top of the lectern, looks left and right at the audience,
// then stands up tall and talks into the microphone, the sound rolling out of it, and ducks down again.
const css = `
.la-lectern { overflow: visible; }
.la-lectern .la-lectern__fx-head, .la-lectern .la-lectern__fx-wave-1, .la-lectern .la-lectern__fx-wave-2 { opacity: 0; }
.la-lectern .la-lectern__fx-head-mouth { transform-box: view-box; transform-origin: 8px 5px; }
.la-lectern .la-lectern__fx-wave-1, .la-lectern .la-lectern__fx-wave-2 { transform-box: view-box; transform-origin: 18px 2px; }
.la-lectern:hover .la-lectern__fx-head, .la-lectern.la-on .la-lectern__fx-head { animation: la-lectern-head 1.3s both; }
.la-lectern:hover .la-lectern__fx-head-look, .la-lectern.la-on .la-lectern__fx-head-look { animation: la-lectern-look 1.3s both; }
.la-lectern:hover .la-lectern__fx-head-mouth, .la-lectern.la-on .la-lectern__fx-head-mouth { animation: la-lectern-talk 1.3s both; }
.la-lectern:hover .la-lectern__fx-wave-1, .la-lectern.la-on .la-lectern__fx-wave-1 { animation: la-lectern-w1 1.3s both; }
.la-lectern:hover .la-lectern__fx-wave-2, .la-lectern.la-on .la-lectern__fx-wave-2 { animation: la-lectern-w2 1.3s both; }
@keyframes la-lectern-head {
  0% { opacity: 0; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.38% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  35.38% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.62% { opacity: 1; transform: translate(0px, -3.8px); animation-timing-function: linear; }
  73.85% { opacity: 1; transform: translate(0px, -3.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.15% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  86.23% { opacity: 0; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-lectern-look {
  0% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  21.54% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.15% { transform: translate(1px, 0px); animation-timing-function: linear; }
  33.85% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: translate(0.6px, 0px); animation-timing-function: linear; }
  100% { transform: translate(0.6px, 0px); }
}
@keyframes la-lectern-talk {
  0% { transform: scale(1, .3); animation-timing-function: linear; }
  43.08% { transform: scale(1, .3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.31% { transform: scale(1, .3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.54% { transform: scale(1, .3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.77% { transform: scale(1, .3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: scale(1, .3); }
}
@keyframes la-lectern-w1 {
  0% { opacity: 0; transform: translateX(-1.5px) scale(.7); animation-timing-function: steps(1, end); }
  47.69% { opacity: 1; transform: translateX(-1.5px) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.69% { opacity: 1; transform: none; animation-timing-function: linear; }
  70.77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.85% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-lectern-w2 {
  0% { opacity: 0; transform: translateX(-1.5px) scale(.7); animation-timing-function: steps(1, end); }
  55.38% { opacity: 1; transform: translateX(-1.5px) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  78.54% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lectern .la-lectern__fx-head, .la-lectern .la-lectern__fx-head-look, .la-lectern .la-lectern__fx-head-mouth, .la-lectern .la-lectern__fx-wave-1, .la-lectern .la-lectern__fx-wave-2 { animation: none !important; } }
`

export function LecternIcon({ size = 24, animate, className, ...props }: LecternIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-lectern-behind-${uid}`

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
      className={`la-lectern${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={behindId}>
          <path d="M0-12h24V4.200H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${behindId})`}>
        <g className="la-lectern__fx-head">
          <path className="la-lectern__fx-head-face" d="M4.3 3a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0z" />
          <path className="la-lectern__fx-head-hair" fill="currentColor" stroke="none" d="M4.3 2.9A3.7 3.7 0 0 1 11.7 2.9C11 1.5 8 1.9 7.2 .2C6.6 1.5 5 1.5 4.3 2.9z" />
          <g className="la-lectern__fx-head-look">
            <path className="la-lectern__fx-head-eyes" fill="currentColor" stroke="none" d="M5.95 3.1a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0zM8.55 3.1a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0z" />
            <path className="la-lectern__fx-head-mouth" fill="currentColor" stroke="none" d="M6.8 5a1.2 .9 0 0 0 2.4 0a1.2 .9 0 0 0-2.4 0z" />
          </g>
        </g>
      </g>
      <path className="la-lectern__fx-wave-1" d="M20.6.2a3.5 3.5 0 0 1 0 3.6" />
      <path className="la-lectern__fx-wave-2" d="M23.2-1.2a6 6 0 0 1 0 6.4" />
      <path d="M15 13h4a2 2 0 0 0 1.901-1.38l1.057-4.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287L3.1 11.621A2 2 0 0 0 5.001 13h4" />
      <path d="M15 22V11a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11" />
      <path d="M18 22H6" />
      <path d="M18 6V3a1 1 0 0 0-1-1h-3" />
    </svg>
  )
}

export default LecternIcon
