import { type SVGProps, useId } from 'react'

export interface BoxingGloveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// POW: the glove is drawn back for a big punch, small and cocked, holds there, and is thrown straight at you: it
// lands in a comic-book burst, white on solid black, that hangs in the air for a beat before the glove comes back
// to guard.
const css = `
.la-boxing-glove .la-boxing-glove__fx-pow { opacity: 0; }
.la-boxing-glove .la-boxing-glove__glove { transform-box: view-box; transform-origin: 12px 12px; }
.la-boxing-glove .la-boxing-glove__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-boxing-glove .la-boxing-glove__fx-pow { transform-box: view-box; transform-origin: 12px 12px; }
.la-boxing-glove:hover .la-boxing-glove__glove, .la-boxing-glove.la-on .la-boxing-glove__glove { animation: la-boxing-glove-glove 1.15s both; }
.la-boxing-glove:hover .la-boxing-glove__hole, .la-boxing-glove.la-on .la-boxing-glove__hole { animation: la-boxing-glove-hole 1.15s both; }
.la-boxing-glove:hover .la-boxing-glove__fx-pow, .la-boxing-glove.la-on .la-boxing-glove__fx-pow { animation: la-boxing-glove-pow 1.15s both; }
@keyframes la-boxing-glove-glove {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  18.26%, 25.22% { transform: rotate(-16deg) scale(.46); stroke-width: 4.2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17%, 68.7% { transform: rotate(4deg) scale(.68); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  89.57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-boxing-glove-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  18.26%, 25.22% { transform: rotate(-16deg) scale(.46); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.17%, 68.7% { transform: rotate(4deg) scale(.68); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-boxing-glove-pow {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  30.43% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39%, 66.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.57% { opacity: 1; transform: scale(.7); animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; transform: scale(.7); }
}
@media (prefers-reduced-motion: reduce) { .la-boxing-glove .la-boxing-glove__glove, .la-boxing-glove .la-boxing-glove__hole, .la-boxing-glove .la-boxing-glove__fx-pow { animation: none !important; } }
`

export function BoxingGloveIcon({ size = 24, animate, className, ...props }: BoxingGloveIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const hitId = `la-boxing-glove-hit-${uid}`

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
      className={`la-boxing-glove${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={hitId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-boxing-glove__hole" fill="#000" stroke="none" d="M5 7a2 2 0 0 0-2 2v2.5a5.5 5.5 0 0 0 4.1 5.32c.501.132.9.554.9 1.072V20a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2a1 1 0 0 1 .293-.707C20.293 16.293 21 14 21 12V7a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5z" />
        </mask>
      </defs>
      <path className="la-boxing-glove__fx-pow" mask={`url(#${hitId})`} fill="currentColor" strokeWidth="1" d="M12 1.2L14.3 4L18.3 2.2L18.3 6.6L21.8 7.5L20.2 10.8L23.5 13.7L19.5 15.4L20.2 19.1L16.5 19L15.3 23.1L12 20.3L9 22.4L7.5 19L3.2 19.6L4.5 15.4L1.3 13.5L3.8 10.8L1.4 7.2L5.7 6.6L6.2 2.9L9.7 4z" />
      <g className="la-boxing-glove__glove">
        <path d="M12 17h3" />
        <path d="M5 7a2 2 0 0 0-2 2v2.5a5.5 5.5 0 0 0 4.1 5.32c.501.132.9.554.9 1.072V20a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2a1 1 0 0 1 .293-.707C20.293 16.293 21 14 21 12V7a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5z" />
        <path d="M7 7v4" />
      </g>
    </svg>
  )
}

export default BoxingGloveIcon
