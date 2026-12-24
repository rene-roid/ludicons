import { type SVGProps, useId } from 'react'

export interface MonitorCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Settings: the screen goes black with two white switches on it, both off; the cog is turned with a click and the first one flips on, another click
// and so does the second, all lit up; then the cog is turned back, the switches flip off again and the screen clears.
// The switches are cut out of the black screen with a mask, which also keeps it clear of the cog.
const css = `
.la-monitor-cog .la-monitor-cog__fx-dark { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-cog .la-monitor-cog__cog { transform-box: view-box; transform-origin: 18px 6px; }
.la-monitor-cog .la-monitor-cog__fx-sw-1, .la-monitor-cog .la-monitor-cog__fx-sw-2, .la-monitor-cog .la-monitor-cog__fx-knob-1, .la-monitor-cog .la-monitor-cog__fx-knob-2 { opacity: 0; }
.la-monitor-cog:hover .la-monitor-cog__fx-dark, .la-monitor-cog.la-on .la-monitor-cog__fx-dark { animation: la-monitor-cog-dark 1.4s both; }
.la-monitor-cog:hover .la-monitor-cog__cog, .la-monitor-cog.la-on .la-monitor-cog__cog { animation: la-monitor-cog-cog 1.4s both; }
.la-monitor-cog:hover .la-monitor-cog__fx-sw-1, .la-monitor-cog.la-on .la-monitor-cog__fx-sw-1 { animation: la-monitor-cog-sw-1 1.4s both; }
.la-monitor-cog:hover .la-monitor-cog__fx-sw-2, .la-monitor-cog.la-on .la-monitor-cog__fx-sw-2 { animation: la-monitor-cog-sw-2 1.4s both; }
.la-monitor-cog:hover .la-monitor-cog__fx-knob-1, .la-monitor-cog.la-on .la-monitor-cog__fx-knob-1 { animation: la-monitor-cog-knob-1 1.4s both; }
.la-monitor-cog:hover .la-monitor-cog__fx-knob-2, .la-monitor-cog.la-on .la-monitor-cog__fx-knob-2 { animation: la-monitor-cog-knob-2 1.4s both; }
@keyframes la-monitor-cog-dark {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 87.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.29% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  94.36%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-monitor-cog-cog {
  0%, 13.57% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  27.86%, 34.29% { transform: rotate(112.5deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48.57%, 65.71% { transform: rotate(225deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-monitor-cog-sw-1 {
  0% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  24.29% { opacity: 1; fill: black; animation-timing-function: steps(1, end); }
  77.14%, 100% { opacity: 1; fill: transparent; }
}
@keyframes la-monitor-cog-sw-2 {
  0% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  45% { opacity: 1; fill: black; animation-timing-function: steps(1, end); }
  72.86%, 100% { opacity: 1; fill: transparent; }
}
@keyframes la-monitor-cog-knob-1 {
  0%, 20.71% { opacity: 1; fill: black; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.29% { opacity: 1; fill: white; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57%, 72.86% { opacity: 1; fill: white; transform: translateX(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.14% { opacity: 1; fill: black; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.71%, 100% { opacity: 1; fill: black; transform: none; }
}
@keyframes la-monitor-cog-knob-2 {
  0%, 41.43% { opacity: 1; fill: black; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { opacity: 1; fill: white; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.29%, 68.57% { opacity: 1; fill: white; transform: translateX(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.86% { opacity: 1; fill: black; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.43%, 100% { opacity: 1; fill: black; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cog .la-monitor-cog__fx-dark, .la-monitor-cog .la-monitor-cog__cog, .la-monitor-cog .la-monitor-cog__fx-sw-1, .la-monitor-cog .la-monitor-cog__fx-sw-2, .la-monitor-cog .la-monitor-cog__fx-knob-1, .la-monitor-cog .la-monitor-cog__fx-knob-2 { animation: none !important; } }
`

export function MonitorCogIcon({ size = 24, animate, className, ...props }: MonitorCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-monitor-cog-screen-${uid}`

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
      className={`la-monitor-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={screenId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle cx="18" cy="6" r="6.3" fill="black" stroke="none" />
          <g stroke="black" strokeWidth={1.1}>
            <rect className="la-monitor-cog__fx-sw-1" x="4.2" y="4.9" width="6.6" height="3.6" rx="1.8" />
            <rect className="la-monitor-cog__fx-sw-2" x="4.2" y="11.3" width="6.6" height="3.6" rx="1.8" />
            <path strokeWidth={1.4} d="M13.3 13.1h5.4" />
          </g>
          <g fill="black" stroke="none">
            <circle className="la-monitor-cog__fx-knob-1" cx="6" cy="6.7" r=".9" />
            <circle className="la-monitor-cog__fx-knob-2" cx="6" cy="13.1" r=".9" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${screenId})`}>
        <rect className="la-monitor-cog__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <path d="M12 17v4" />
      <g className="la-monitor-cog__cog">
        <path d="m14.305 7.53.923-.382" />
        <path d="m15.228 4.852-.923-.383" />
        <path d="m16.852 3.228-.383-.924" />
        <path d="m16.852 8.772-.383.923" />
        <path d="m19.148 3.228.383-.924" />
        <path d="m19.53 9.696-.382-.924" />
        <path d="m20.772 4.852.924-.383" />
        <path d="m20.772 7.148.924.383" />
        <circle cx="18" cy="6" r="3" />
      </g>
      <path d="M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCogIcon
