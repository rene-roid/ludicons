import { type SVGProps, useId } from 'react'

export interface MousePointerBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Access denied: the slash steps aside and the ring looks like a button, the pointer cannot resist, dashes over and clicks it, solid;
// then the slash slams down through it, white on ink, no!, and the pointer is thrown out head over heels, back into its corner.
// The pointer, drawn fatter in a mask, keeps a clear edge while it is on the button.
const css = `
.la-mouse-pointer-ban .la-mouse-pointer-ban__tumble { transform-box: view-box; transform-origin: 6.2px 6.2px; }
.la-mouse-pointer-ban .la-mouse-pointer-ban__button { transform-box: view-box; transform-origin: 16px 16px; }
.la-mouse-pointer-ban .la-mouse-pointer-ban__fx-ink, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-no { opacity: 0; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__pointer, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__pointer { animation: la-mouse-pointer-ban-pointer 1.35s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__tumble, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__tumble { animation: la-mouse-pointer-ban-tumble 1.35s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__press, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__press { animation: la-mouse-pointer-ban-press 1.35s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__button, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__button { animation: la-mouse-pointer-ban-button 1.35s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__fx-ink, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__fx-ink { animation: la-mouse-pointer-ban-ink 1.35s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__slash, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__slash { animation: la-mouse-pointer-ban-slash 1.35s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__fx-no, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__fx-no { animation: la-mouse-pointer-ban-no 1.35s both; }
@keyframes la-mouse-pointer-ban-pointer {
  0%, 13.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.04% { transform: translate(-.4px, -.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.63%, 51.11% { transform: translate(11.2px, 11.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.11%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ban-tumble {
  0%, 29.63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.59% { transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.52%, 51.11% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.81% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  74.89%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ban-press {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  29.63% { fill: currentColor; animation-timing-function: steps(1, end); }
  71.11%, 100% { fill: transparent; }
}
@keyframes la-mouse-pointer-ban-button {
  0%, 31.11% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.07% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.48% { transform: none; animation-timing-function: steps(1, end); }
  51.11% { transform: scale(1.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ban-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.59% { opacity: 1; animation-timing-function: steps(1, end); }
  41.48% { opacity: 0; animation-timing-function: steps(1, end); }
  51.11% { opacity: 1; animation-timing-function: steps(1, end); }
  80.74%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-ban-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.11% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  11.19% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.04% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.11% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-pointer-ban-no {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51.11% { opacity: 1; animation-timing-function: steps(1, end); }
  80.74%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-ban .la-mouse-pointer-ban__pointer, .la-mouse-pointer-ban .la-mouse-pointer-ban__tumble, .la-mouse-pointer-ban .la-mouse-pointer-ban__press, .la-mouse-pointer-ban .la-mouse-pointer-ban__button, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-ink, .la-mouse-pointer-ban .la-mouse-pointer-ban__slash, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-no { animation: none !important; } }
`

export function MousePointerBanIcon({ size = 24, animate, className, ...props }: MousePointerBanIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-mouse-pointer-ban-halo-${uid}`
  const noId = `la-mouse-pointer-ban-no-${uid}`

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
      className={`la-mouse-pointer-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-mouse-pointer-ban__pointer">
            <g className="la-mouse-pointer-ban__tumble">
              <path fill="black" stroke="black" strokeWidth={5} d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" />
            </g>
          </g>
        </mask>
        <mask id={noId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-mouse-pointer-ban__fx-no" stroke="black" strokeWidth={2.4} d="m11.8 11.8 8.4 8.4" />
        </mask>
      </defs>
      <g className="la-mouse-pointer-ban__button">
        <g mask={`url(#${haloId})`}>
          <circle cx="16" cy="16" r="6" />
          <g mask={`url(#${noId})`}>
            <circle className="la-mouse-pointer-ban__fx-ink" cx="16" cy="16" r="6" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path className="la-mouse-pointer-ban__slash" pathLength={1} d="m11.8 11.8 8.4 8.4" />
      </g>
      <g className="la-mouse-pointer-ban__pointer">
        <g className="la-mouse-pointer-ban__tumble">
          <path className="la-mouse-pointer-ban__press" d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" />
        </g>
      </g>
    </svg>
  )
}

export default MousePointerBanIcon
