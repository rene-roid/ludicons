import type { SVGProps } from 'react'

export interface ToggleRightPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Day mode: the knob is flicked over to the left, clicks solid and bursts into a shining sun, and a cloud drifts in
// beside it. Then the sun folds up and the knob slides home (pair of toggle-left).
const css = `
.la-toggle-right-playful .la-toggle-right-playful__fx-sun { opacity: 0; }
.la-toggle-right-playful .la-toggle-right-playful__fx-sun-core, .la-toggle-right-playful .la-toggle-right-playful__fx-sun-rays { transform-box: view-box; transform-origin: 9px 12px; }
.la-toggle-right-playful .la-toggle-right-playful__fx-cloud { opacity: 0; }
.la-toggle-right-playful .la-toggle-right-playful__fx-cloud { transform-box: view-box; transform-origin: 17px 14px; }
.la-toggle-right-playful:hover .la-toggle-right-playful__knob, .la-toggle-right-playful.la-on .la-toggle-right-playful__knob { animation: la-toggle-right-playful-flick 1.15s both; }
.la-toggle-right-playful:hover .la-toggle-right-playful__rim, .la-toggle-right-playful.la-on .la-toggle-right-playful__rim { animation: la-toggle-right-playful-rim-hide 1.15s both; }
.la-toggle-right-playful:hover .la-toggle-right-playful__fx-sun, .la-toggle-right-playful.la-on .la-toggle-right-playful__fx-sun { animation: la-toggle-right-playful-sun-show 1.15s both; }
.la-toggle-right-playful:hover .la-toggle-right-playful__fx-sun-core, .la-toggle-right-playful.la-on .la-toggle-right-playful__fx-sun-core { animation: la-toggle-right-playful-core 1.15s both; }
.la-toggle-right-playful:hover .la-toggle-right-playful__fx-sun-rays, .la-toggle-right-playful.la-on .la-toggle-right-playful__fx-sun-rays { animation: la-toggle-right-playful-rays 1.15s both; }
.la-toggle-right-playful:hover .la-toggle-right-playful__fx-cloud, .la-toggle-right-playful.la-on .la-toggle-right-playful__fx-cloud { animation: la-toggle-right-playful-cloud 1.15s both; }
@keyframes la-toggle-right-playful-flick {
  0% { transform: none; animation-timing-function: linear; }
  2.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.35% { transform: translate(-6px, 0px); animation-timing-function: linear; }
  72.17% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: none; }
}
@keyframes la-toggle-right-playful-rim-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  24.35% { opacity: 0; animation-timing-function: steps(1, end); }
  72.17%, 100% { opacity: 1; }
}
@keyframes la-toggle-right-playful-sun-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.35% { opacity: 1; animation-timing-function: steps(1, end); }
  72.17%, 100% { opacity: 0; }
}
@keyframes la-toggle-right-playful-core {
  0% { transform: scale(1.7); animation-timing-function: linear; }
  24.35% { transform: scale(1.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.78% { transform: none; animation-timing-function: linear; }
  64.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: scale(1.7); }
}
@keyframes la-toggle-right-playful-rays {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  27.83% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: linear; }
  61.74% { opacity: 1; transform: rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83% { opacity: 1; transform: rotate(45deg) scale(.55); animation-timing-function: steps(1, end); }
  67.91%, 100% { opacity: 0; transform: scale(.55); }
}
@keyframes la-toggle-right-playful-cloud {
  0% { opacity: 0; transform: translateX(2px) scale(.5); animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; transform: translateX(2px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.48% { opacity: 1; transform: translateX(-.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.83% { opacity: 1; transform: translateX(1px) scale(.3); animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; transform: translateX(1px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-toggle-right-playful .la-toggle-right-playful__knob, .la-toggle-right-playful .la-toggle-right-playful__rim, .la-toggle-right-playful .la-toggle-right-playful__fx-sun, .la-toggle-right-playful .la-toggle-right-playful__fx-sun-core, .la-toggle-right-playful .la-toggle-right-playful__fx-sun-rays, .la-toggle-right-playful .la-toggle-right-playful__fx-cloud { animation: none !important; } }
`

export function ToggleRightPlayfulIcon({ size = 24, animate, className, ...props }: ToggleRightPlayfulIconProps) {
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
      className={`la-toggle-right-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-toggle-right-playful__rim">
        <circle className="la-toggle-right-playful__knob" cx="15" cy="12" r="3" />
      </g>
      <g className="la-toggle-right-playful__fx-sun">
        <circle className="la-toggle-right-playful__fx-sun-core" fill="currentColor" stroke="none" cx="9" cy="12" r="2.3" />
        <path className="la-toggle-right-playful__fx-sun-rays" strokeWidth={1.4} d="M12.6 12L13.2 12M11.55 14.55L11.97 14.97M9 15.6L9 16.2M6.45 14.55L6.03 14.97M5.4 12L4.8 12M6.45 9.45L6.03 9.03M9 8.4L9 7.8M11.55 9.45L11.97 9.03" />
      </g>
      <path className="la-toggle-right-playful__fx-cloud" fill="currentColor" stroke="none" d="M15.8 15.3a1.2 1.2 0 0 1-.1-2.4 1.75 1.75 0 0 1 3.2-.4 1.45 1.45 0 0 1-.2 2.8z" />
      <rect width="20" height="14" x="2" y="5" rx="7" />
    </svg>
  )
}

export default ToggleRightPlayfulIcon
