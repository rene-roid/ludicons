import { type SVGProps, useId } from 'react'

export interface PillIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Inside the capsule: one half fills with colour, it pops open and six little beads of medicine burst out of the gap,
// hang there, jump back in, and it snaps shut.
const css = `
.la-pill { overflow: visible; }
.la-pill__fx-half-a, .la-pill__fx-half-b { opacity: 0; }
.la-pill__fx-bead-1, .la-pill__fx-bead-2, .la-pill__fx-bead-3, .la-pill__fx-bead-4, .la-pill__fx-bead-5, .la-pill__fx-bead-6 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-pill:hover .la-pill__whole, .la-pill.la-on .la-pill__whole { animation: la-pill-whole 1.15s both; }
.la-pill:hover .la-pill__fx-half-a, .la-pill.la-on .la-pill__fx-half-a { animation: la-pill-half-a 1.15s both; }
.la-pill:hover .la-pill__fx-half-b, .la-pill.la-on .la-pill__fx-half-b { animation: la-pill-half-b 1.15s both; }
.la-pill:hover .la-pill__colour, .la-pill.la-on .la-pill__colour { animation: la-pill-colour 1.15s both; }
.la-pill:hover .la-pill__fx-bead-1, .la-pill.la-on .la-pill__fx-bead-1 { animation: la-pill-bead-1 1.15s both; }
.la-pill:hover .la-pill__fx-bead-2, .la-pill.la-on .la-pill__fx-bead-2 { animation: la-pill-bead-2 1.15s both; }
.la-pill:hover .la-pill__fx-bead-3, .la-pill.la-on .la-pill__fx-bead-3 { animation: la-pill-bead-3 1.15s both; }
.la-pill:hover .la-pill__fx-bead-4, .la-pill.la-on .la-pill__fx-bead-4 { animation: la-pill-bead-4 1.15s both; }
.la-pill:hover .la-pill__fx-bead-5, .la-pill.la-on .la-pill__fx-bead-5 { animation: la-pill-bead-5 1.15s both; }
.la-pill:hover .la-pill__fx-bead-6, .la-pill.la-on .la-pill__fx-bead-6 { animation: la-pill-bead-6 1.15s both; }
@keyframes la-pill-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { opacity: 0; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 1; }
}
@keyframes la-pill-half-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: none; }
  21.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.96% { opacity: 1; transform: translate(-.4px, .4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52% { opacity: 1; transform: translate(2.4px, -2.4px); }
  66.09% { opacity: 1; transform: translate(2.4px, -2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.78% { opacity: 1; transform: none; }
  97.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pill-half-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: none; }
  21.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.96% { opacity: 1; transform: translate(.4px, -.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52% { opacity: 1; transform: translate(-2.4px, 2.4px); }
  66.09% { opacity: 1; transform: translate(-2.4px, 2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.78% { opacity: 1; transform: none; }
  97.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pill-colour {
  0%, 1.74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13% { transform: translate(-9.5px, 9.5px); }
  78.26% { transform: translate(-9.5px, 9.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52%, 100% { transform: none; }
}
@keyframes la-pill-bead-1 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { opacity: 1; transform: translate(7.1px, 3.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(7.952px, 4.144px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.3% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  71.48%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pill-bead-2 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  30.87% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.13% { opacity: 1; transform: translate(4.5px, 7.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(5.04px, 8.624px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.61% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  72.78%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pill-bead-3 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  33.04% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.3% { opacity: 1; transform: translate(2.8px, 2.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(3.136px, 3.136px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.91% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  74.09%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pill-bead-4 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { opacity: 1; transform: translate(-7.1px, -3.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(-7.952px, -4.144px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.3% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  71.48%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pill-bead-5 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  30.87% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.13% { opacity: 1; transform: translate(-4.5px, -7.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(-5.04px, -8.624px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.61% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  72.78%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pill-bead-6 {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  33.04% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.3% { opacity: 1; transform: translate(-2.8px, -2.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(-3.136px, -3.136px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.91% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  74.09%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-pill .la-pill__whole, .la-pill .la-pill__fx-half-a, .la-pill .la-pill__fx-half-b, .la-pill .la-pill__colour, .la-pill .la-pill__fx-bead-1, .la-pill .la-pill__fx-bead-2, .la-pill .la-pill__fx-bead-3, .la-pill .la-pill__fx-bead-4, .la-pill .la-pill__fx-bead-5, .la-pill .la-pill__fx-bead-6 { animation: none !important; } }
`

export function PillIcon({ size = 24, animate, className, ...props }: PillIconProps) {
  const id = `la-pill-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-pill${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-fill`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-pill__colour" d="M-9-9 33 33V60H-40V-9z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-pill__whole">
        <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7" />
        <path d="m8.5 8.5 7 7" />
      </g>
      <circle className="la-pill__fx-bead-1" cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-pill__fx-bead-2" cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle className="la-pill__fx-bead-3" cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-pill__fx-bead-4" cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle className="la-pill__fx-bead-5" cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle className="la-pill__fx-bead-6" cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <path className="la-pill__fx-half-a" d="M8.5 8.5l5-5a4.95 4.95 0 1 1 7 7l-5 5" />
      <g className="la-pill__fx-half-b">
        <path className="la-pill__fx-half-b-shell" d="M8.5 8.5l-5 5a4.95 4.95 0 1 0 7 7l5-5z" />
        <path className="la-pill__fx-half-b-fill" fill="currentColor" stroke="none" mask={`url(#${id}-fill)`} d="M8.5 8.5l-5 5a4.95 4.95 0 1 0 7 7l5-5z" />
      </g>
    </svg>
  )
}

export default PillIcon
