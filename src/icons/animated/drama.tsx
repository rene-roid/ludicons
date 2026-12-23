import type { SVGProps } from 'react'

export interface DramaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A two-hander: the comedy mask squeezes its eyes shut and roars with laughter, ha ha ha, and the tragedy mask in
// front of it bursts into a wail, mouth wide open and fat tears spurting from its eyes.
const css = `
.la-drama .la-drama__fx-laugh, .la-drama .la-drama__fx-wail, .la-drama .la-drama__fx-tear1, .la-drama .la-drama__fx-tear2 { opacity: 0; }
.la-drama .la-drama__fx-tear1 { transform-box: fill-box; transform-origin: 0 0; }
.la-drama .la-drama__fx-tear2 { transform-box: fill-box; transform-origin: 0 0; }
.la-drama:hover .la-drama__joy, .la-drama.la-on .la-drama__joy { animation: la-drama-joy 1.2s both; }
.la-drama:hover .la-drama__happy, .la-drama.la-on .la-drama__happy { animation: la-drama-happy-show 1.2s steps(1, end) both; }
.la-drama:hover .la-drama__fx-laugh, .la-drama.la-on .la-drama__fx-laugh { animation: la-drama-fx-laugh-show 1.2s steps(1, end) both; }
.la-drama:hover .la-drama__sorrow, .la-drama.la-on .la-drama__sorrow { animation: la-drama-sorrow 1.2s both; }
.la-drama:hover .la-drama__sad, .la-drama.la-on .la-drama__sad { animation: la-drama-sad-show 1.2s steps(1, end) both; }
.la-drama:hover .la-drama__fx-wail, .la-drama.la-on .la-drama__fx-wail { animation: la-drama-fx-wail-show 1.2s steps(1, end) both; }
.la-drama:hover .la-drama__fx-tear1, .la-drama.la-on .la-drama__fx-tear1 { animation: la-drama-fx-tear1-show 1.2s steps(1, end) both, la-drama-fx-tear1 1.2s both; }
.la-drama:hover .la-drama__fx-tear2, .la-drama.la-on .la-drama__fx-tear2 { animation: la-drama-fx-tear2-show 1.2s steps(1, end) both, la-drama-fx-tear2 1.2s both; }
@keyframes la-drama-joy {
  0% { transform: none; }
  3.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.5% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-drama-happy-show {
  0% { opacity: 1; }
  4.17% { opacity: 0; }
  66.67% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-drama-fx-laugh-show {
  0% { opacity: 0; }
  4.17% { opacity: 1; }
  66.67% { opacity: 0; }
}
@keyframes la-drama-sorrow {
  0% { transform: none; }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: translateY(1px); }
  80% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-drama-sad-show {
  0% { opacity: 1; }
  28.33% { opacity: 0; }
  88.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-drama-fx-wail-show {
  0% { opacity: 0; }
  28.33% { opacity: 1; }
  88.33% { opacity: 0; }
}
@keyframes la-drama-fx-tear1-show {
  0% { opacity: 0; }
  31.67% { opacity: 1; }
  56.67% { opacity: 0; }
}
@keyframes la-drama-fx-tear1 {
  0% { transform: translate(5.5px, 5.2px) rotate(50deg) scale(.5); }
  31.67% { transform: translate(5.5px, 5.2px) rotate(50deg) scale(.5); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  41.67% { transform: translate(3.2px, 3.2px) rotate(20deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  56.67% { transform: translate(2px, 7.2px) scale(.8); }
  100% { transform: translate(2px, 7.2px) scale(.8); }
}
@keyframes la-drama-fx-tear2-show {
  0% { opacity: 0; }
  57.5% { opacity: 1; }
  82.5% { opacity: 0; }
}
@keyframes la-drama-fx-tear2 {
  0% { transform: translate(5.5px, 5.2px) rotate(50deg) scale(.5); }
  57.5% { transform: translate(5.5px, 5.2px) rotate(50deg) scale(.5); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  67.5% { transform: translate(3.2px, 3.2px) rotate(20deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  82.5% { transform: translate(2px, 7.2px) scale(.8); }
  100% { transform: translate(2px, 7.2px) scale(.8); }
}
@media (prefers-reduced-motion: reduce) { .la-drama .la-drama__joy, .la-drama .la-drama__happy, .la-drama .la-drama__fx-laugh, .la-drama .la-drama__sorrow, .la-drama .la-drama__sad, .la-drama .la-drama__fx-wail, .la-drama .la-drama__fx-tear1, .la-drama .la-drama__fx-tear2 { animation: none !important; } }
`

export function DramaIcon({ size = 24, animate, className, ...props }: DramaIconProps) {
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
      className={`la-drama${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-drama__joy">
        <g className="la-drama__happy">
          <path d="M14 6h.01" />
          <path d="M18 6h.01" />
          <path d="M17.4 9.9c-.8.8-2 .8-2.8 0" />
        </g>
        <path d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3" />
        <g className="la-drama__fx-laugh">
          <path className="la-drama__fx-laugh-eyes" strokeWidth={1.6} d="m12.7 6.5 1.2-1.3 1.2 1.3M16.9 6.5l1.2-1.3 1.2 1.3" />
          <path className="la-drama__fx-laugh-mouth" fill="currentColor" stroke="none" d="M13.2 8.8h5.6a.6.6 0 0 1 .6.7c-.3 2.2-1.7 3.8-3.4 3.8s-3.1-1.6-3.4-3.8a.6.6 0 0 1 .6-.7z" />
        </g>
      </g>
      <g className="la-drama__sorrow">
        <g className="la-drama__sad">
          <path d="M10 11h.01" />
          <path d="M6.5 13.1h.01" />
          <path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4" />
        </g>
        <path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" />
        <g className="la-drama__fx-wail" transform="translate(8.1 12.2) rotate(-31)">
          <path className="la-drama__fx-wail-eyes" strokeWidth={1.7} d="M-3.3 .2q1.1.9 2-.7M2.9.2q-1.1.9-2-.7" />
          <path className="la-drama__fx-wail-mouth" fill="currentColor" stroke="none" d="M-2.5 5.9C-2.5 4-1.5 2.8 0 2.8s2.5 1.2 2.5 3.1a.6.6 0 0 1-.6.6h-3.8a.6.6 0 0 1-.6-.6z" />
        </g>
      </g>
      <path className="la-drama__fx-tear1" fill="currentColor" stroke="none" d="M0-2.4C.9-1 1.7-.2 1.7.7a1.7 1.7 0 0 1-3.4 0C-1.7-.2-.9-1 0-2.4z" />
      <path className="la-drama__fx-tear2" fill="currentColor" stroke="none" d="M0-2.4C.9-1 1.7-.2 1.7.7a1.7 1.7 0 0 1-3.4 0C-1.7-.2-.9-1 0-2.4z" />
    </svg>
  )
}

export default DramaIcon
