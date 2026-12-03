import { useId, type SVGProps } from 'react'

export interface BallWaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Beach ball: it is pushed down under the water (a mask shaped like the wave hides what is submerged) and
// held there, straining, then let go: it shoots up out of the
// wave spinning, flinging a splash to both sides, drops back in with a squash and bobs on the swell.
const css = `
.la-ball-wave .la-ball-wave__ball, .la-ball-wave .la-ball-wave__seam { transform-box: view-box; transform-origin: 12px 9px; }
.la-ball-wave .la-ball-wave__fx-drop { opacity: 0; }
.la-ball-wave:hover .la-ball-wave__ball, .la-ball-wave.la-on .la-ball-wave__ball { animation: la-ball-wave-dunk 1.1s both; }
.la-ball-wave:hover .la-ball-wave__seam, .la-ball-wave.la-on .la-ball-wave__seam { animation: la-ball-wave-spin 1.1s both; }
.la-ball-wave:hover .la-ball-wave__wave, .la-ball-wave.la-on .la-ball-wave__wave { animation: la-ball-wave-swell 1.1s both; }
.la-ball-wave:hover .la-ball-wave__fx-drop-l, .la-ball-wave.la-on .la-ball-wave__fx-drop-l { animation: la-ball-wave-splash-l 1.1s linear both; }
.la-ball-wave:hover .la-ball-wave__fx-drop-r, .la-ball-wave.la-on .la-ball-wave__fx-drop-r { animation: la-ball-wave-splash-r 1.1s linear both; }
.la-ball-wave:hover .la-ball-wave__fx-drop-l2, .la-ball-wave.la-on .la-ball-wave__fx-drop-l2 { animation: la-ball-wave-splash-l2 1.1s linear both; }
.la-ball-wave:hover .la-ball-wave__fx-drop-r2, .la-ball-wave.la-on .la-ball-wave__fx-drop-r2 { animation: la-ball-wave-splash-r2 1.1s linear both; }
@keyframes la-ball-wave-dunk {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(3.8px) scale(1.04, .96); animation-timing-function: ease-in-out; }
  19.5% { transform: translateY(4.2px) scale(1.05, .95); animation-timing-function: ease-in-out; }
  23% { transform: translateY(3.9px) scale(1.04, .96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(-1.3px) scale(.96, 1.04); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  52% { transform: translateY(1.2px) scale(1.06, .94); animation-timing-function: ease-out; }
  62% { transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  72% { transform: translateY(.35px); animation-timing-function: ease-in-out; }
  82% { transform: translateY(-.1px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}

@keyframes la-ball-wave-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 23% { transform: rotate(25deg); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  60% { transform: rotate(-340deg); animation-timing-function: ease-in-out; }
  72% { transform: rotate(-368deg); animation-timing-function: ease-in-out; }
  82% { transform: rotate(-357deg); animation-timing-function: ease-in-out; }
  90% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  91%, 100% { transform: none; }
}
@keyframes la-ball-wave-swell {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17%, 23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(.6px); animation-timing-function: ease-in-out; }
  40% { transform: translateY(-.3px); animation-timing-function: ease-in-out; }
  52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(.7px); animation-timing-function: ease-in-out; }
  65% { transform: translateY(-.3px); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@keyframes la-ball-wave-splash-l {
  0%, 23% { opacity: 0; transform: none; animation-timing-function: ease-out; }
  25% { opacity: 1; transform: translate(-.3px, -1.5px); animation-timing-function: ease-out; }
  32% { opacity: 1; transform: translate(-1.3px, -3.8px); animation-timing-function: ease-in; }
  45%, 100% { opacity: 0; transform: translate(-2.8px, -2.2px); }
}

@keyframes la-ball-wave-splash-r {
  0%, 23% { opacity: 0; transform: none; animation-timing-function: ease-out; }
  25% { opacity: 1; transform: translate(.3px, -1.5px); animation-timing-function: ease-out; }
  32% { opacity: 1; transform: translate(1.3px, -3.8px); animation-timing-function: ease-in; }
  45%, 100% { opacity: 0; transform: translate(2.8px, -2.2px); }
}

@keyframes la-ball-wave-splash-l2 {
  0%, 24% { opacity: 0; transform: none; animation-timing-function: ease-out; }
  26% { opacity: 1; transform: translate(-.3px, -1px); animation-timing-function: ease-out; }
  33% { opacity: 1; transform: translate(-1.1px, -2.6px); animation-timing-function: ease-in; }
  43%, 100% { opacity: 0; transform: translate(-2px, -1.4px); }
}

@keyframes la-ball-wave-splash-r2 {
  0%, 24% { opacity: 0; transform: none; animation-timing-function: ease-out; }
  26% { opacity: 1; transform: translate(.3px, -1px); animation-timing-function: ease-out; }
  33% { opacity: 1; transform: translate(1.1px, -2.6px); animation-timing-function: ease-in; }
  43%, 100% { opacity: 0; transform: translate(2px, -1.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-ball-wave .la-ball-wave__ball, .la-ball-wave .la-ball-wave__seam, .la-ball-wave .la-ball-wave__wave, .la-ball-wave .la-ball-wave__fx-drop-l, .la-ball-wave .la-ball-wave__fx-drop-r, .la-ball-wave .la-ball-wave__fx-drop-l2, .la-ball-wave .la-ball-wave__fx-drop-r2 { animation: none !important; } }
`

export function BallWaveIcon({ size = 24, animate, className, ...props }: BallWaveIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const waterId = `la-ball-wave-water-${uid}`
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
      className={`la-ball-wave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ball-wave__wave" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <defs>
        <mask id={waterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v20h-2c-.6-.5-1.2-1-2.5-1-2.5 0-2.5 2-5 2-2.6 0-2.4-2-5-2-2.5 0-2.5 2-5 2-1.3 0-1.9-.5-2.5-1H0z" />
        </mask>
      </defs>
      <g mask={`url(#${waterId})`}>
        <g className="la-ball-wave__ball">
          <path className="la-ball-wave__seam" d="M7.757 13.243a2 6 45 1 0 8.486-8.486 2 6 45 1 0-8.486 8.486" />
          <circle cx="12" cy="9" r="6" />
        </g>
      </g>
      <path className="la-ball-wave__fx-drop la-ball-wave__fx-drop-l" d="M6.6 18.4h.01" />
      <path className="la-ball-wave__fx-drop la-ball-wave__fx-drop-r" d="M17.4 18.4h.01" />
      <path className="la-ball-wave__fx-drop la-ball-wave__fx-drop-l2" strokeWidth={1.5} d="M4.8 19.4h.01" />
      <path className="la-ball-wave__fx-drop la-ball-wave__fx-drop-r2" strokeWidth={1.5} d="M19.2 19.4h.01" />
    </svg>
  )
}

export default BallWaveIcon
