import { useId, type SVGProps } from 'react'

export interface SunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The light comes on: the rays draw into the disc, which swells up solid with them; then they shoot out again
// one after another round the clock, and the disc eases back and opens from its middle.
const css = `
.la-sun .la-sun__disc, .la-sun .la-sun__fx-ink, .la-sun .la-sun__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-sun .la-sun__fx-ink, .la-sun .la-sun__hole { transform: scale(0); }
.la-sun:hover .la-sun__disc, .la-sun.la-on .la-sun__disc { animation: la-sun-swell 1s both; }
.la-sun:hover .la-sun__fx-ink, .la-sun.la-on .la-sun__fx-ink { animation: la-sun-light 1s both; }
.la-sun:hover .la-sun__hole, .la-sun.la-on .la-sun__hole { animation: la-sun-clear 1s both; }
.la-sun:hover .la-sun__n, .la-sun.la-on .la-sun__n { animation: la-sun-n 1s both; }
.la-sun:hover .la-sun__ne, .la-sun.la-on .la-sun__ne { animation: la-sun-ne 1s both; }
.la-sun:hover .la-sun__e, .la-sun.la-on .la-sun__e { animation: la-sun-e 1s both; }
.la-sun:hover .la-sun__se, .la-sun.la-on .la-sun__se { animation: la-sun-se 1s both; }
.la-sun:hover .la-sun__s, .la-sun.la-on .la-sun__s { animation: la-sun-s 1s both; }
.la-sun:hover .la-sun__sw, .la-sun.la-on .la-sun__sw { animation: la-sun-sw 1s both; }
.la-sun:hover .la-sun__w, .la-sun.la-on .la-sun__w { animation: la-sun-w 1s both; }
.la-sun:hover .la-sun__nw, .la-sun.la-on .la-sun__nw { animation: la-sun-nw 1s both; }
@keyframes la-sun-swell {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 26% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-sun-light {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-sun-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  72% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-sun-n {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(0, 5.5px); animation-timing-function: linear; }
  27% { transform: translate(0, 5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(0, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57%, 100% { transform: none; }
}
@keyframes la-sun-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(-3.89px, 3.89px); animation-timing-function: linear; }
  31.2% { transform: translate(-3.89px, 3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.2% { transform: translate(.57px, -.57px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.2%, 100% { transform: none; }
}
@keyframes la-sun-e {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(-5.5px, 0); animation-timing-function: linear; }
  35.4% { transform: translate(-5.5px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.4% { transform: translate(.8px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.4%, 100% { transform: none; }
}
@keyframes la-sun-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(-3.89px, -3.89px); animation-timing-function: linear; }
  39.6% { transform: translate(-3.89px, -3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.6% { transform: translate(.57px, .57px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.6%, 100% { transform: none; }
}
@keyframes la-sun-s {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(0, -5.5px); animation-timing-function: linear; }
  43.8% { transform: translate(0, -5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.8% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.8%, 100% { transform: none; }
}
@keyframes la-sun-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(3.89px, -3.89px); animation-timing-function: linear; }
  48% { transform: translate(3.89px, -3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63% { transform: translate(-.57px, .57px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-sun-w {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(5.5px, 0); animation-timing-function: linear; }
  52.2% { transform: translate(5.5px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.2% { transform: translate(-.8px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.2%, 100% { transform: none; }
}
@keyframes la-sun-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translate(3.89px, 3.89px); animation-timing-function: linear; }
  56.4% { transform: translate(3.89px, 3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.4% { transform: translate(-.57px, -.57px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sun .la-sun__disc, .la-sun .la-sun__fx-ink, .la-sun .la-sun__hole, .la-sun .la-sun__n, .la-sun .la-sun__ne, .la-sun .la-sun__e, .la-sun .la-sun__se, .la-sun .la-sun__s, .la-sun .la-sun__sw, .la-sun .la-sun__w, .la-sun .la-sun__nw { animation: none !important; } }
`

export function SunIcon({ size = 24, animate, className, ...props }: SunIconProps) {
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
      className={`la-sun${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-sun-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-sun__hole" cx="12" cy="12" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-sun__n" d="M12 2v2" />
      <path className="la-sun__ne" d="m19.07 4.93-1.41 1.41" />
      <path className="la-sun__e" d="M20 12h2" />
      <path className="la-sun__se" d="m17.66 17.66 1.41 1.41" />
      <path className="la-sun__s" d="M12 20v2" />
      <path className="la-sun__sw" d="m6.34 17.66-1.41 1.41" />
      <path className="la-sun__w" d="M2 12h2" />
      <path className="la-sun__nw" d="m4.93 4.93 1.41 1.41" />
      <g className="la-sun__disc">
        <circle cx="12" cy="12" r="4" />
        <g mask={`url(#la-sun-ink-${uid})`}>
          <circle className="la-sun__fx-ink" cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default SunIcon
