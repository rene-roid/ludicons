import type { SVGProps } from 'react'

export interface BroomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sweeping: the broom is drawn back and swept hard twice, swinging from the hand at the top of the handle, the
// bristles dragging a beat behind; every stroke sends three crumbs flying off across the floor.
const css = `
.la-broom .la-broom__fx-crumb-a, .la-broom .la-broom__fx-crumb-b, .la-broom .la-broom__fx-crumb-c, .la-broom .la-broom__fx-crumb-d, .la-broom .la-broom__fx-crumb-e, .la-broom .la-broom__fx-crumb-f { opacity: 0; }
.la-broom .la-broom__sweep { transform-box: view-box; transform-origin: 22px 2px; }
.la-broom .la-broom__head { transform-box: view-box; transform-origin: 13.5px 10.5px; }
.la-broom .la-broom__fx-crumb-a { transform-box: fill-box; transform-origin: center; }
.la-broom .la-broom__fx-crumb-b { transform-box: fill-box; transform-origin: center; }
.la-broom .la-broom__fx-crumb-c { transform-box: fill-box; transform-origin: center; }
.la-broom .la-broom__fx-crumb-d { transform-box: fill-box; transform-origin: center; }
.la-broom .la-broom__fx-crumb-e { transform-box: fill-box; transform-origin: center; }
.la-broom .la-broom__fx-crumb-f { transform-box: fill-box; transform-origin: center; }
.la-broom:hover .la-broom__sweep, .la-broom.la-on .la-broom__sweep { animation: la-broom-sweep 1.15s both; }
.la-broom:hover .la-broom__head, .la-broom.la-on .la-broom__head { animation: la-broom-head 1.15s both; }
.la-broom:hover .la-broom__fx-crumb-a, .la-broom.la-on .la-broom__fx-crumb-a { animation: la-broom-crumb-a 1.15s both; }
.la-broom:hover .la-broom__fx-crumb-b, .la-broom.la-on .la-broom__fx-crumb-b { animation: la-broom-crumb-b 1.15s both; }
.la-broom:hover .la-broom__fx-crumb-c, .la-broom.la-on .la-broom__fx-crumb-c { animation: la-broom-crumb-c 1.15s both; }
.la-broom:hover .la-broom__fx-crumb-d, .la-broom.la-on .la-broom__fx-crumb-d { animation: la-broom-crumb-d 1.15s both; }
.la-broom:hover .la-broom__fx-crumb-e, .la-broom.la-on .la-broom__fx-crumb-e { animation: la-broom-crumb-e 1.15s both; }
.la-broom:hover .la-broom__fx-crumb-f, .la-broom.la-on .la-broom__fx-crumb-f { animation: la-broom-crumb-f 1.15s both; }
@keyframes la-broom-sweep {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  13.91% { transform: rotate(12deg) scale(0.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  30% { transform: rotate(-13deg) scale(0.88); stroke-width: 2.27px; animation-timing-function: ease-in-out; }
  43.91% { transform: rotate(11deg) scale(0.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  58% { transform: rotate(-13deg) scale(0.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-broom-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.26% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  34.35% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  48.26% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  62.35% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.35%, 100% { transform: none; }
}
@keyframes la-broom-crumb-a {
  0% { opacity: 0; transform: translate(-5px, 2px) scale(.6); animation-timing-function: steps(1, end); }
  22.17% { opacity: 1; transform: translate(-5px, 2px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.48%, 38.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.39% { opacity: 1; transform: translate(1px, 1.5px) scale(0); animation-timing-function: steps(1, end); }
  47.48%, 100% { opacity: 0; transform: translate(1px, 1.5px) scale(0); }
}
@keyframes la-broom-crumb-b {
  0% { opacity: 0; transform: translate(-5px, 4px) scale(.6); animation-timing-function: steps(1, end); }
  23.48% { opacity: 1; transform: translate(-5px, 4px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78%, 40% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.7% { opacity: 1; transform: translate(1px, 3px) scale(0); animation-timing-function: steps(1, end); }
  48.78%, 100% { opacity: 0; transform: translate(1px, 3px) scale(0); }
}
@keyframes la-broom-crumb-c {
  0% { opacity: 0; transform: translate(-6px, 3px) scale(.6); animation-timing-function: steps(1, end); }
  25.22% { opacity: 1; transform: translate(-6px, 3px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52%, 41.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.43% { opacity: 1; transform: translate(0.5px, 4px) scale(0); animation-timing-function: steps(1, end); }
  50.52%, 100% { opacity: 0; transform: translate(0.5px, 4px) scale(0); }
}
@keyframes la-broom-crumb-d {
  0% { opacity: 0; transform: translate(-5px, 4px) scale(.6); animation-timing-function: steps(1, end); }
  50.87% { opacity: 1; transform: translate(-5px, 4px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.17%, 67.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.09% { opacity: 1; transform: translate(1px, 3px) scale(0); animation-timing-function: steps(1, end); }
  76.17%, 100% { opacity: 0; transform: translate(1px, 3px) scale(0); }
}
@keyframes la-broom-crumb-e {
  0% { opacity: 0; transform: translate(-5px, 2px) scale(.6); animation-timing-function: steps(1, end); }
  52.17% { opacity: 1; transform: translate(-5px, 2px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.48%, 68.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.39% { opacity: 1; transform: translate(1px, 1.5px) scale(0); animation-timing-function: steps(1, end); }
  77.48%, 100% { opacity: 0; transform: translate(1px, 1.5px) scale(0); }
}
@keyframes la-broom-crumb-f {
  0% { opacity: 0; transform: translate(-6px, 2px) scale(.6); animation-timing-function: steps(1, end); }
  53.91% { opacity: 1; transform: translate(-6px, 2px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.22%, 70.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.13% { opacity: 1; transform: translate(1px, 4px) scale(0); animation-timing-function: steps(1, end); }
  79.22%, 100% { opacity: 0; transform: translate(1px, 4px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-broom .la-broom__sweep, .la-broom .la-broom__head, .la-broom .la-broom__fx-crumb-a, .la-broom .la-broom__fx-crumb-b, .la-broom .la-broom__fx-crumb-c, .la-broom .la-broom__fx-crumb-d, .la-broom .la-broom__fx-crumb-e, .la-broom .la-broom__fx-crumb-f { animation: none !important; } }
`

export function BroomIcon({ size = 24, animate, className, ...props }: BroomIconProps) {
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
      className={`la-broom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-broom__sweep">
        <path d="M13.5 10.5 22 2" />
        <g className="la-broom__head">
          <path d="M14.734 13.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204z" />
          <path d="m5 18 2-2" />
          <path d="m7.699 10.7 5.602 5.601" />
        </g>
      </g>
      <g fill="currentColor" stroke="none">
        <circle className="la-broom__fx-crumb-a" cx="21.5" cy="15.5" r="1.5" />
        <circle className="la-broom__fx-crumb-b" cx="21.8" cy="20" r="1.3" />
        <circle className="la-broom__fx-crumb-c" cx="18.3" cy="18.3" r="1.3" />
        <circle className="la-broom__fx-crumb-d" cx="21.2" cy="18.2" r="1.5" />
        <circle className="la-broom__fx-crumb-e" cx="19.3" cy="14.3" r="1.3" />
        <circle className="la-broom__fx-crumb-f" cx="18.2" cy="21.3" r="1.3" />
      </g>
    </svg>
  )
}

export default BroomIcon
