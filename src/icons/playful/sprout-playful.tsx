import { type SVGProps, useId } from 'react'

export interface SproutPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Surprise harvest: somebody tugs at the sprout once, twice, and on the third pull it pops out of the ground with
// a fat carrot on the end, crumbs of earth flying. It is admired and planted back (it leaves the frame on
// purpose).
const css = `
.la-sprout-playful { overflow: visible; }
.la-sprout-playful .la-sprout-playful__fx-root { opacity: 0; }
.la-sprout-playful .la-sprout-playful__ground { transform-box: view-box; transform-origin: 12px 21px; }
.la-sprout-playful .la-sprout-playful__fx-crumb-1 { opacity: 0; }
.la-sprout-playful .la-sprout-playful__fx-crumb-2 { opacity: 0; }
.la-sprout-playful .la-sprout-playful__fx-crumb-3 { opacity: 0; }
.la-sprout-playful:hover .la-sprout-playful__plant, .la-sprout-playful.la-on .la-sprout-playful__plant { animation: la-sprout-playful-plant 1.16s both; }
.la-sprout-playful:hover .la-sprout-playful__fx-root, .la-sprout-playful.la-on .la-sprout-playful__fx-root { animation: la-sprout-playful-fx-root 1.16s both; }
.la-sprout-playful:hover .la-sprout-playful__ground, .la-sprout-playful.la-on .la-sprout-playful__ground { animation: la-sprout-playful-ground 1.16s both; }
.la-sprout-playful:hover .la-sprout-playful__fx-crumb-1, .la-sprout-playful.la-on .la-sprout-playful__fx-crumb-1 { animation: la-sprout-playful-fx-crumb-1 1.16s both; }
.la-sprout-playful:hover .la-sprout-playful__fx-crumb-2, .la-sprout-playful.la-on .la-sprout-playful__fx-crumb-2 { animation: la-sprout-playful-fx-crumb-2 1.16s both; }
.la-sprout-playful:hover .la-sprout-playful__fx-crumb-3, .la-sprout-playful.la-on .la-sprout-playful__fx-crumb-3 { animation: la-sprout-playful-fx-crumb-3 1.16s both; }
@keyframes la-sprout-playful-plant {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.76% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.28% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.17% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  41.38% { transform: translateY(-9.6px); animation-timing-function: ease-out; }
  46.55% { transform: translateY(-10.2px); animation-timing-function: steps(1, end); }
  74.14% { transform: translateY(-10.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.79% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sprout-playful-fx-root {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.17% { opacity: 1; animation-timing-function: steps(1, end); }
  88.79% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sprout-playful-ground {
  0% { transform: none; animation-timing-function: steps(1, end); }
  87.07% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.52% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.14% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sprout-playful-fx-crumb-1 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  37.93% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .8, .6, 1); }
  46.55% { opacity: 1; transform: translate(-3px, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.34% { opacity: 1; transform: translate(-5px, 1px); animation-timing-function: steps(1, end); }
  60.43% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-sprout-playful-fx-crumb-2 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  37.93% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .8, .6, 1); }
  46.55% { opacity: 1; transform: translate(3.3px, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.34% { opacity: 1; transform: translate(5.5px, 1px); animation-timing-function: steps(1, end); }
  60.43% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-sprout-playful-fx-crumb-3 {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  37.93% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .8, .6, 1); }
  46.55% { opacity: 1; transform: translate(4.8px, -2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.34% { opacity: 1; transform: translate(8px, 1px); animation-timing-function: steps(1, end); }
  60.43% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sprout-playful .la-sprout-playful__plant, .la-sprout-playful .la-sprout-playful__fx-root, .la-sprout-playful .la-sprout-playful__ground, .la-sprout-playful .la-sprout-playful__fx-crumb-1, .la-sprout-playful .la-sprout-playful__fx-crumb-2, .la-sprout-playful .la-sprout-playful__fx-crumb-3 { animation: none !important; } }
`

export function SproutPlayfulIcon({ size = 24, animate, className, ...props }: SproutPlayfulIconProps) {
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
      className={`la-sprout-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-sprout-playful-above-${uid}`}>
          <path d="M-4-14h32v34H-4z" />
        </clipPath>
        <mask id={`la-sprout-playful-rings-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.1} d="M7 23.2h3.2M17 25h-3.6M7 26.7h3.4" />
        </mask>
      </defs>
      <path className="la-sprout-playful__plant" d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
      <path className="la-sprout-playful__plant" d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
      <path className="la-sprout-playful__ground" d="M5 21h14" />
      <g clipPath={`url(#la-sprout-playful-above-${uid})`}>
        <g className="la-sprout-playful__fx-root">
          <g className="la-sprout-playful__plant" mask={`url(#la-sprout-playful-rings-${uid})`}>
            <path className="la-sprout-playful__fx-root-carrot" fill="currentColor" stroke="none" d="M12 20.3c2.7-1 5 .2 4.6 2.5-.5 2.9-2.3 5.5-3.7 7.2-.5.6-1.3.6-1.8 0-1.4-1.7-3.2-4.3-3.7-7.2-.4-2.3 1.9-3.5 4.6-2.5z" />
          </g>
        </g>
      </g>
      <g fill="currentColor" stroke="none">
        <circle className="la-sprout-playful__fx-crumb-1" cx="8.5" cy="19" r="1.3" />
        <circle className="la-sprout-playful__fx-crumb-2" cx="15.5" cy="19" r="1.3" />
        <circle className="la-sprout-playful__fx-crumb-3" cx="16" cy="19.2" r="1" />
      </g>
    </svg>
  )
}

export default SproutPlayfulIcon
