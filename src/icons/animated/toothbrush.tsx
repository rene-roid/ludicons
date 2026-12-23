import type { SVGProps } from 'react'

export interface ToothbrushIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brushing a tooth: a tooth turns up in front of the bristles, the brush scrubs up and down along it and works up a
// lather, and when it is done the tooth is polished solid and twinkles.
const css = `
.la-toothbrush .la-toothbrush__fx-tooth { opacity: 0; transform-box: view-box; transform-origin: 5px 5.5px; }
.la-toothbrush .la-toothbrush__fx-clean { opacity: 0; }
.la-toothbrush .la-toothbrush__fx-foam-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush .la-toothbrush__fx-foam-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush .la-toothbrush__fx-foam-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush .la-toothbrush__fx-twinkle { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-toothbrush:hover .la-toothbrush__brush, .la-toothbrush.la-on .la-toothbrush__brush { animation: la-toothbrush-brush 1.2s both; }
.la-toothbrush:hover .la-toothbrush__handle, .la-toothbrush.la-on .la-toothbrush__handle { animation: la-toothbrush-handle 1.2s both; }
.la-toothbrush:hover .la-toothbrush__fx-tooth, .la-toothbrush.la-on .la-toothbrush__fx-tooth { animation: la-toothbrush-tooth 1.2s both; }
.la-toothbrush:hover .la-toothbrush__fx-clean, .la-toothbrush.la-on .la-toothbrush__fx-clean { animation: la-toothbrush-clean 1.2s both; }
.la-toothbrush:hover .la-toothbrush__fx-foam-1, .la-toothbrush.la-on .la-toothbrush__fx-foam-1 { animation: la-toothbrush-foam-1 1.2s both; }
.la-toothbrush:hover .la-toothbrush__fx-foam-2, .la-toothbrush.la-on .la-toothbrush__fx-foam-2 { animation: la-toothbrush-foam-2 1.2s both; }
.la-toothbrush:hover .la-toothbrush__fx-foam-3, .la-toothbrush.la-on .la-toothbrush__fx-foam-3 { animation: la-toothbrush-foam-3 1.2s both; }
.la-toothbrush:hover .la-toothbrush__fx-twinkle, .la-toothbrush.la-on .la-toothbrush__fx-twinkle { animation: la-toothbrush-twinkle 1.2s both; }
@keyframes la-toothbrush-brush {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.67% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { transform: translate(-0.7px, -1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { transform: translate(-3.6px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
}
@keyframes la-toothbrush-handle {
  0% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { stroke-dasharray: 13.57 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.67% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { stroke-dasharray: 13.57 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { stroke-dasharray: 13.57 40; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.5% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { stroke-dasharray: 17.55 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
}
@keyframes la-toothbrush-tooth {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  90% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96.67% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  96.75% { opacity: 0; transform: scale(.4); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-toothbrush-clean {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-toothbrush-foam-1 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.33% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  63.42% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-toothbrush-foam-2 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.33% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  68.42% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-toothbrush-foam-3 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.67% { opacity: 1; transform: scale(1.15); animation-timing-function: steps(1, end); }
  66.75% { opacity: 0; transform: scale(1.15); }
  100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-toothbrush-twinkle {
  0% { opacity: 0; transform: rotate(-60deg) scale(.3); animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; transform: rotate(-60deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  90% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96.67% { opacity: 1; transform: rotate(45deg) scale(.3); animation-timing-function: steps(1, end); }
  96.75% { opacity: 0; transform: rotate(45deg) scale(.3); }
  100% { opacity: 0; transform: rotate(45deg) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-toothbrush .la-toothbrush__brush, .la-toothbrush .la-toothbrush__handle, .la-toothbrush .la-toothbrush__fx-tooth, .la-toothbrush .la-toothbrush__fx-clean, .la-toothbrush .la-toothbrush__fx-foam-1, .la-toothbrush .la-toothbrush__fx-foam-2, .la-toothbrush .la-toothbrush__fx-foam-3, .la-toothbrush .la-toothbrush__fx-twinkle { animation: none !important; } }
`

export function ToothbrushIcon({ size = 24, animate, className, ...props }: ToothbrushIconProps) {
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
      className={`la-toothbrush${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      {/* the tooth, its lather and the twinkle */}
      <g className="la-toothbrush__fx-tooth">
        <path className="la-toothbrush__fx-tooth-outline" strokeWidth={1.8} d="M5 2.7C4 2.2 2.9 1.7 2.1 2.6 1 4 1.6 5.6 2.1 6.7c.4.9.3 2.8 1.2 2.9.9 0 .8-2.2 1.7-2.2s.8 2.2 1.7 2.2c.9-.1.8-2 1.2-2.9.5-1.1 1.1-2.7 0-4.1C7.1 1.7 6 2.2 5 2.7z" />
        <path className="la-toothbrush__fx-clean" fill="currentColor" strokeWidth={1.8} d="M5 2.7C4 2.2 2.9 1.7 2.1 2.6 1 4 1.6 5.6 2.1 6.7c.4.9.3 2.8 1.2 2.9.9 0 .8-2.2 1.7-2.2s.8 2.2 1.7 2.2c.9-.1.8-2 1.2-2.9.5-1.1 1.1-2.7 0-4.1C7.1 1.7 6 2.2 5 2.7z" />
      </g>
      <g className="la-toothbrush__brush">
        <path className="la-toothbrush__handle" d="M15 11c-2 2-4 2-6 4l-7 7" />
        <path d="m22 4-7.414 7.414-2-2A2 2 0 0 1 14 6c0-.512.196-1.024.586-1.414A2 2 0 0 1 16 4a2 2 0 0 1 3.262-1.552l2.152 2.138" />
      </g>
      <circle className="la-toothbrush__fx-foam-1" strokeWidth={1.3} cx="11" cy="2.8" r="1.3" />
      <circle className="la-toothbrush__fx-foam-2" strokeWidth={1.3} cx="7" cy="12.6" r="1.7" />
      <circle className="la-toothbrush__fx-foam-3" strokeWidth={1.3} cx="3.4" cy="13.6" r="1.4" />
      <path className="la-toothbrush__fx-twinkle" strokeWidth={1.6} d="M3.6 12.4v4M1.6 14.4h4" />
    </svg>
  )
}

export default ToothbrushIcon
