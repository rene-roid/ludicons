import { useId, type SVGProps } from 'react'

export interface RatioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turn your phone for the widescreen version: the portrait frame lights up as a screen with a play button, it turns a quarter
// turn into the landscape frame while the button stays upright, and it switches off. The frame it leaves draws in
// behind the screen and comes back out once the screen is across it.
const css = `
.la-ratio .la-ratio__fx-power { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-ratio .la-ratio__tall, .la-ratio .la-ratio__wide, .la-ratio .la-ratio__fx-power-screen { transform-box: view-box; transform-origin: 12px 12px; }
.la-ratio:hover .la-ratio__fx-power, .la-ratio.la-on .la-ratio__fx-power { animation: la-ratio-fx-power 1.2s both; }
.la-ratio:hover .la-ratio__fx-power-screen, .la-ratio.la-on .la-ratio__fx-power-screen { animation: la-ratio-fx-power-screen 1.2s both; }
.la-ratio:hover .la-ratio__tall, .la-ratio.la-on .la-ratio__tall { animation: la-ratio-tall 1.2s both; }
.la-ratio:hover .la-ratio__wide, .la-ratio.la-on .la-ratio__wide { animation: la-ratio-wide 1.2s both; }
@keyframes la-ratio-fx-power {
  0% { opacity: 0; transform: scaleY(.06); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scaleY(.06); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: scaleY(.08); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: scaleY(.08); }
}
@keyframes la-ratio-fx-power-screen {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: rotate(90deg); }
}
@keyframes la-ratio-tall {
  0%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  33.1% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: scaleY(.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; transform: none; }
}
@keyframes la-ratio-wide {
  0%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33% { opacity: 1; transform: scaleX(.62); animation-timing-function: steps(1, end); }
  33.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ratio .la-ratio__fx-power, .la-ratio .la-ratio__fx-power-screen, .la-ratio .la-ratio__tall, .la-ratio .la-ratio__wide { animation: none !important; } }
`

export function RatioIcon({ size = 24, animate, className, ...props }: RatioIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-ratio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-ratio-play-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M10.2 9v6l4.8-3z" fill="#000" stroke="#000" strokeWidth={1.2} />
        </mask>
      </defs>
      <rect className="la-ratio__tall" width="12" height="20" x="6" y="2" rx="2" />
      <rect className="la-ratio__wide" width="20" height="12" x="2" y="6" rx="2" />
      {/* the lit screen */}
      <g mask={`url(#la-ratio-play-${id})`}>
        <g className="la-ratio__fx-power">
          <rect className="la-ratio__fx-power-screen" fill="currentColor" width="12" height="20" x="6" y="2" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default RatioIcon
