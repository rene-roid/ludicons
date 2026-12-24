import { useId, type SVGProps } from 'react'

export interface SunMediumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brightness set to the middle: the rays draw into the disc, which swells up solid; then the light comes up in
// two steps, first the four straight rays, then the four between them, and the disc opens again.
const css = `
.la-sun-medium .la-sun-medium__disc, .la-sun-medium .la-sun-medium__fx-ink, .la-sun-medium .la-sun-medium__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-sun-medium .la-sun-medium__fx-ink, .la-sun-medium .la-sun-medium__hole { transform: scale(0); }
.la-sun-medium:hover .la-sun-medium__disc, .la-sun-medium.la-on .la-sun-medium__disc { animation: la-sun-medium-swell .96s both; }
.la-sun-medium:hover .la-sun-medium__fx-ink, .la-sun-medium.la-on .la-sun-medium__fx-ink { animation: la-sun-medium-light .96s both; }
.la-sun-medium:hover .la-sun-medium__hole, .la-sun-medium.la-on .la-sun-medium__hole { animation: la-sun-medium-clear .96s both; }
.la-sun-medium:hover .la-sun-medium__n, .la-sun-medium.la-on .la-sun-medium__n { animation: la-sun-medium-n .96s both; }
.la-sun-medium:hover .la-sun-medium__ne, .la-sun-medium.la-on .la-sun-medium__ne { animation: la-sun-medium-ne .96s both; }
.la-sun-medium:hover .la-sun-medium__e, .la-sun-medium.la-on .la-sun-medium__e { animation: la-sun-medium-e .96s both; }
.la-sun-medium:hover .la-sun-medium__se, .la-sun-medium.la-on .la-sun-medium__se { animation: la-sun-medium-se .96s both; }
.la-sun-medium:hover .la-sun-medium__s, .la-sun-medium.la-on .la-sun-medium__s { animation: la-sun-medium-s .96s both; }
.la-sun-medium:hover .la-sun-medium__sw, .la-sun-medium.la-on .la-sun-medium__sw { animation: la-sun-medium-sw .96s both; }
.la-sun-medium:hover .la-sun-medium__w, .la-sun-medium.la-on .la-sun-medium__w { animation: la-sun-medium-w .96s both; }
.la-sun-medium:hover .la-sun-medium__nw, .la-sun-medium.la-on .la-sun-medium__nw { animation: la-sun-medium-nw .96s both; }
@keyframes la-sun-medium-swell {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 27.08% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.92%, 100% { transform: none; }
}
@keyframes la-sun-medium-light {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.58% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-sun-medium-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  70.83% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-sun-medium-n {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(0, 5.5px); animation-timing-function: linear; }
  31.25% { transform: translate(0, 5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.96%, 100% { transform: none; }
}
@keyframes la-sun-medium-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(-3.89px, 3.89px); animation-timing-function: linear; }
  53.13% { transform: translate(-3.89px, 3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-sun-medium-e {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(-5.5px, 0); animation-timing-function: linear; }
  31.25% { transform: translate(-5.5px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.96%, 100% { transform: none; }
}
@keyframes la-sun-medium-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(-3.89px, -3.89px); animation-timing-function: linear; }
  53.13% { transform: translate(-3.89px, -3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-sun-medium-s {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(0, -5.5px); animation-timing-function: linear; }
  31.25% { transform: translate(0, -5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.96%, 100% { transform: none; }
}
@keyframes la-sun-medium-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(3.89px, -3.89px); animation-timing-function: linear; }
  53.13% { transform: translate(3.89px, -3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83%, 100% { transform: none; }
}
@keyframes la-sun-medium-w {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(5.5px, 0); animation-timing-function: linear; }
  31.25% { transform: translate(5.5px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.96%, 100% { transform: none; }
}
@keyframes la-sun-medium-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.71% { transform: translate(3.89px, 3.89px); animation-timing-function: linear; }
  53.13% { transform: translate(3.89px, 3.89px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sun-medium .la-sun-medium__disc, .la-sun-medium .la-sun-medium__fx-ink, .la-sun-medium .la-sun-medium__hole, .la-sun-medium .la-sun-medium__n, .la-sun-medium .la-sun-medium__ne, .la-sun-medium .la-sun-medium__e, .la-sun-medium .la-sun-medium__se, .la-sun-medium .la-sun-medium__s, .la-sun-medium .la-sun-medium__sw, .la-sun-medium .la-sun-medium__w, .la-sun-medium .la-sun-medium__nw { animation: none !important; } }
`

export function SunMediumIcon({ size = 24, animate, className, ...props }: SunMediumIconProps) {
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
      className={`la-sun-medium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-sun-medium-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-sun-medium__hole" cx="12" cy="12" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-sun-medium__n" d="M12 3v1" />
      <path className="la-sun-medium__ne" d="m18.364 5.636-.707.707" />
      <path className="la-sun-medium__e" d="M20 12h1" />
      <path className="la-sun-medium__se" d="m17.657 17.657.707.707" />
      <path className="la-sun-medium__s" d="M12 20v1" />
      <path className="la-sun-medium__sw" d="m6.343 17.657-.707.707" />
      <path className="la-sun-medium__w" d="M3 12h1" />
      <path className="la-sun-medium__nw" d="m5.636 5.636.707.707" />
      <g className="la-sun-medium__disc">
        <circle cx="12" cy="12" r="4" />
        <g mask={`url(#la-sun-medium-ink-${uid})`}>
          <circle className="la-sun-medium__fx-ink" cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default SunMediumIcon
