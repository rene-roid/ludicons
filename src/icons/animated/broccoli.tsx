import { useId, type SVGProps } from 'react'

export interface BroccoliIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sprouting: the crown draws back into a single bud on the stalk, then the florets burst out of it one after
// another, pop, pop, pop, until the head is full again and its two creases
// are drawn back in. The crown is drawn as the outline of a union of circles
// (white discs minus black discs in a mask), so the florets always merge cleanly.
const css = `
.la-broccoli .la-broccoli__inner-a-out { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-a-in { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-b-out { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-b-in { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-c-out { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-c-in { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-d-out { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-d-in { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-e-out { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-e-in { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-f-out { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-f-in { transform-box: fill-box; transform-origin: center; }
.la-broccoli .la-broccoli__inner-a-core { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-broccoli .la-broccoli__inner-b-core { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-broccoli .la-broccoli__inner-c-core { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-broccoli .la-broccoli__inner-d-core { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-broccoli .la-broccoli__inner-e-core { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-broccoli .la-broccoli__inner-f-core { transform-box: view-box; transform-origin: 12.6px 12.6px; }
.la-broccoli .la-broccoli__fx-crown { opacity: 0; }
.la-broccoli .la-broccoli__fx-ink { opacity: 0; }
.la-broccoli:hover .la-broccoli__inner-a-out, .la-broccoli.la-on .la-broccoli__inner-a-out { animation: la-broccoli-a-out 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-a-in, .la-broccoli.la-on .la-broccoli__inner-a-in { animation: la-broccoli-a-in 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-b-out, .la-broccoli.la-on .la-broccoli__inner-b-out { animation: la-broccoli-b-out 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-b-in, .la-broccoli.la-on .la-broccoli__inner-b-in { animation: la-broccoli-b-in 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-c-out, .la-broccoli.la-on .la-broccoli__inner-c-out { animation: la-broccoli-c-out 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-c-in, .la-broccoli.la-on .la-broccoli__inner-c-in { animation: la-broccoli-c-in 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-d-out, .la-broccoli.la-on .la-broccoli__inner-d-out { animation: la-broccoli-d-out 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-d-in, .la-broccoli.la-on .la-broccoli__inner-d-in { animation: la-broccoli-d-in 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-e-out, .la-broccoli.la-on .la-broccoli__inner-e-out { animation: la-broccoli-e-out 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-e-in, .la-broccoli.la-on .la-broccoli__inner-e-in { animation: la-broccoli-e-in 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-f-out, .la-broccoli.la-on .la-broccoli__inner-f-out { animation: la-broccoli-f-out 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-f-in, .la-broccoli.la-on .la-broccoli__inner-f-in { animation: la-broccoli-f-in 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-a-core, .la-broccoli.la-on .la-broccoli__inner-a-core { animation: la-broccoli-a-core 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-b-core, .la-broccoli.la-on .la-broccoli__inner-b-core { animation: la-broccoli-b-core 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-c-core, .la-broccoli.la-on .la-broccoli__inner-c-core { animation: la-broccoli-c-core 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-d-core, .la-broccoli.la-on .la-broccoli__inner-d-core { animation: la-broccoli-d-core 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-e-core, .la-broccoli.la-on .la-broccoli__inner-e-core { animation: la-broccoli-e-core 1.15s both; }
.la-broccoli:hover .la-broccoli__inner-f-core, .la-broccoli.la-on .la-broccoli__inner-f-core { animation: la-broccoli-f-core 1.15s both; }
.la-broccoli:hover .la-broccoli__crown, .la-broccoli.la-on .la-broccoli__crown { animation: la-broccoli-crown 1.15s both; }
.la-broccoli:hover .la-broccoli__crease, .la-broccoli.la-on .la-broccoli__crease { animation: la-broccoli-crease 1.15s both; }
.la-broccoli:hover .la-broccoli__fx-crown, .la-broccoli.la-on .la-broccoli__fx-crown { animation: la-broccoli-fx-crown 1.15s both; }
.la-broccoli:hover .la-broccoli__fx-ink, .la-broccoli.la-on .la-broccoli__fx-ink { animation: la-broccoli-ink 1.15s both; }
@keyframes la-broccoli-a-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(4.6px, 5.6px) scale(0.82); animation-timing-function: linear; }
  24% { transform: translate(4.6px, 5.6px) scale(0.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-a-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(4.6px, 5.6px) scale(0.7); animation-timing-function: linear; }
  24% { transform: translate(4.6px, 5.6px) scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-b-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-0.4px, 6.6px) scale(0.82); animation-timing-function: linear; }
  42% { transform: translate(-0.4px, 6.6px) scale(0.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-b-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-0.4px, 6.6px) scale(0.7); animation-timing-function: linear; }
  42% { transform: translate(-0.4px, 6.6px) scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-c-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-5.4px, 6.6px) scale(1.367); animation-timing-function: linear; }
  60% { transform: translate(-5.4px, 6.6px) scale(1.367); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-c-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-5.4px, 6.6px) scale(2.1); animation-timing-function: linear; }
  60% { transform: translate(-5.4px, 6.6px) scale(2.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-d-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-5.4px, 1.6px) scale(0.82); animation-timing-function: linear; }
  33% { transform: translate(-5.4px, 1.6px) scale(0.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-d-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-5.4px, 1.6px) scale(0.7); animation-timing-function: linear; }
  33% { transform: translate(-5.4px, 1.6px) scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-e-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-4.4px, -3.4px) scale(0.82); animation-timing-function: linear; }
  51% { transform: translate(-4.4px, -3.4px) scale(0.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-e-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(-4.4px, -3.4px) scale(0.7); animation-timing-function: linear; }
  51% { transform: translate(-4.4px, -3.4px) scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-f-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(2.6px, 2.6px) scale(1.025); animation-timing-function: linear; }
  24% { transform: translate(2.6px, 2.6px) scale(1.025); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-f-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: translate(2.6px, 2.6px) scale(1.05); animation-timing-function: linear; }
  24% { transform: translate(2.6px, 2.6px) scale(1.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-a-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: scale(0); animation-timing-function: linear; }
  24% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-b-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: scale(0); animation-timing-function: linear; }
  42% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-c-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: scale(0); animation-timing-function: linear; }
  60% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-d-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: scale(0); animation-timing-function: linear; }
  33% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-e-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: scale(0); animation-timing-function: linear; }
  51% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-f-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { transform: scale(0); animation-timing-function: linear; }
  24% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-broccoli-crown {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-broccoli-crease {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  68% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-broccoli-fx-crown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  94% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-broccoli-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-broccoli .la-broccoli__inner-a-out, .la-broccoli .la-broccoli__inner-a-in, .la-broccoli .la-broccoli__inner-b-out, .la-broccoli .la-broccoli__inner-b-in, .la-broccoli .la-broccoli__inner-c-out, .la-broccoli .la-broccoli__inner-c-in, .la-broccoli .la-broccoli__inner-d-out, .la-broccoli .la-broccoli__inner-d-in, .la-broccoli .la-broccoli__inner-e-out, .la-broccoli .la-broccoli__inner-e-in, .la-broccoli .la-broccoli__inner-f-out, .la-broccoli .la-broccoli__inner-f-in, .la-broccoli .la-broccoli__inner-a-core, .la-broccoli .la-broccoli__inner-b-core, .la-broccoli .la-broccoli__inner-c-core, .la-broccoli .la-broccoli__inner-d-core, .la-broccoli .la-broccoli__inner-e-core, .la-broccoli .la-broccoli__inner-f-core, .la-broccoli .la-broccoli__crown, .la-broccoli .la-broccoli__crease, .la-broccoli .la-broccoli__fx-crown, .la-broccoli .la-broccoli__fx-ink { animation: none !important; } }
`

export function BroccoliIcon({ size = 24, animate, className, ...props }: BroccoliIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-broccoli-mask-${uid}`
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
      className={`la-broccoli${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-broccoli__inner-a-out" cx="8" cy="7" r="5" fill="#fff" stroke="none" />
          <circle className="la-broccoli__inner-b-out" cx="13" cy="6" r="5" fill="#fff" stroke="none" />
          <circle className="la-broccoli__inner-c-out" cx="18" cy="6" r="3" fill="#fff" stroke="none" />
          <circle className="la-broccoli__inner-d-out" cx="18" cy="11" r="5" fill="#fff" stroke="none" />
          <circle className="la-broccoli__inner-e-out" cx="17" cy="16" r="5" fill="#fff" stroke="none" />
          <circle className="la-broccoli__inner-f-out" cx="10" cy="10" r="4" fill="#fff" stroke="none" />
          <path className="la-broccoli__inner-a-core" d="M12.6 12.6L8 7" stroke="#000" strokeWidth={5} />
          <path className="la-broccoli__inner-b-core" d="M12.6 12.6L13 6" stroke="#000" strokeWidth={5} />
          <path className="la-broccoli__inner-c-core" d="M12.6 12.6L18 6" stroke="#000" strokeWidth={2} />
          <path className="la-broccoli__inner-d-core" d="M12.6 12.6L18 11" stroke="#000" strokeWidth={5} />
          <path className="la-broccoli__inner-e-core" d="M12.6 12.6L17 16" stroke="#000" strokeWidth={5} />
          <path className="la-broccoli__inner-f-core" d="M12.6 12.6L10 10" stroke="#000" strokeWidth={5} />
          <circle className="la-broccoli__inner-a-in" cx="8" cy="7" r="3" fill="#000" stroke="none" />
          <circle className="la-broccoli__inner-b-in" cx="13" cy="6" r="3" fill="#000" stroke="none" />
          <circle className="la-broccoli__inner-c-in" cx="18" cy="6" r="1" fill="#000" stroke="none" />
          <circle className="la-broccoli__inner-d-in" cx="18" cy="11" r="3" fill="#000" stroke="none" />
          <circle className="la-broccoli__inner-e-in" cx="17" cy="16" r="3" fill="#000" stroke="none" />
          <circle className="la-broccoli__inner-f-in" cx="10" cy="10" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M15.606 14.204c-3.5 1.5-5.899 4.503-8.899 7.503A1 1 0 0 1 6 22c-2 0-4-2-4-4a1 1 0 0 1 .293-.707c1.911-1.911 3.823-3.578 5.347-5.441" />
      <path className="la-broccoli__crease" pathLength={1} d="M10 13a3 3 0 0 1-2.121-5.121" />
      <path className="la-broccoli__crease" pathLength={1} d="M16.573 14.737A4 4 0 0 1 14 11" />
      <g className="la-broccoli__crown">
        <path d="M7.14 10.907a4 4 0 1 1 2.756-7.43A4 4 0 0 1 16.7 4.48a2 2 0 0 1 2.82 2.82 4 4 0 0 1 1.002 6.805 4 4 0 1 1-7.51 1.59" />
      </g>
      <g className="la-broccoli__fx-crown">
        <rect className="la-broccoli__fx-ink" width="24" height="24" fill="currentColor" stroke="none" mask={`url(#${maskId})`} />
      </g>
    </svg>
  )
}

export default BroccoliIcon
