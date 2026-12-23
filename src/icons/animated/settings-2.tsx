import { useId, type SVGProps } from 'react'

export interface Settings2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tuning: the two sliders are pushed past each other to the far ends, then home in on the middle, where they line up
// and light up solid, in tune, before they slide back.
const css = `
.la-settings-2 .la-settings-2__fx-full, .la-settings-2 .la-settings-2__fx-solid { opacity: 0; }
.la-settings-2 .la-settings-2__fx-ink { opacity: 0; }
.la-settings-2:hover .la-settings-2__fx-ink, .la-settings-2.la-on .la-settings-2__fx-ink { opacity: 1; }
.la-settings-2 .la-settings-2__fx-solid { transform-box: fill-box; transform-origin: center; }
.la-settings-2:hover .la-settings-2__top, .la-settings-2.la-on .la-settings-2__top { animation: la-settings-2-top 1.2s both; }
.la-settings-2:hover .la-settings-2__bottom, .la-settings-2.la-on .la-settings-2__bottom { animation: la-settings-2-bottom 1.2s both; }
.la-settings-2:hover .la-settings-2__hole-top, .la-settings-2.la-on .la-settings-2__hole-top { animation: la-settings-2-top 1.2s both; }
.la-settings-2:hover .la-settings-2__hole-bottom, .la-settings-2.la-on .la-settings-2__hole-bottom { animation: la-settings-2-bottom 1.2s both; }
.la-settings-2:hover .la-settings-2__tracks, .la-settings-2.la-on .la-settings-2__tracks { animation: la-settings-2-tracks 1.2s both; }
.la-settings-2:hover .la-settings-2__fx-full, .la-settings-2.la-on .la-settings-2__fx-full { animation: la-settings-2-fx-full 1.2s both; }
.la-settings-2:hover .la-settings-2__fx-solid, .la-settings-2.la-on .la-settings-2__fx-solid { animation: la-settings-2-fx-solid 1.2s both; }
@keyframes la-settings-2-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 30% { transform: translateX(10px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50%, 68% { transform: translateX(5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-settings-2-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 30% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50%, 68% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-settings-2-tracks {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 1; }
}
@keyframes la-settings-2-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; }
}
@keyframes la-settings-2-fx-solid {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  49% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-settings-2 .la-settings-2__top, .la-settings-2 .la-settings-2__bottom, .la-settings-2 .la-settings-2__hole-top, .la-settings-2 .la-settings-2__hole-bottom, .la-settings-2 .la-settings-2__tracks, .la-settings-2 .la-settings-2__fx-full, .la-settings-2 .la-settings-2__fx-solid { animation: none !important; } }
`

export function Settings2Icon({ size = 24, animate, className, ...props }: Settings2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const knobsId = `la-settings-2-knobs-${uid}`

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
      className={`la-settings-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={knobsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-settings-2__hole-top" cx="7" cy="7" r="3" fill="black" stroke="none" />
          <circle className="la-settings-2__hole-bottom" cx="17" cy="17" r="3" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-settings-2__tracks">
        <path d="M14 17H5" />
        <path d="M19 7h-9" />
      </g>
      <g className="la-settings-2__fx-full" mask={`url(#${knobsId})`}>
        <path className="la-settings-2__fx-ink" d="M5 7h14" />
        <path className="la-settings-2__fx-ink" d="M5 17h14" />
      </g>
      <g className="la-settings-2__bottom">
        <circle cx="17" cy="17" r="3" />
        <circle className="la-settings-2__fx-solid" cx="17" cy="17" r="3" fill="currentColor" />
      </g>
      <g className="la-settings-2__top">
        <circle cx="7" cy="7" r="3" />
        <circle className="la-settings-2__fx-solid" cx="7" cy="7" r="3" fill="currentColor" />
      </g>
    </svg>
  )
}

export default Settings2Icon
