import { useId, type SVGProps } from 'react'

export interface SaladIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tossed like a chef does it: the bowl dips and flicks up, the lettuce and the tomato fly out of it, the lettuce turning
// right over in the air, and all of it drops back in with a thud.
const css = `
.la-salad { overflow: visible; }
.la-salad .la-salad__fx-close { opacity: 0; }
.la-salad .la-salad__lettuce { transform-box: view-box; transform-origin: 15.6px 8px; }
.la-salad .la-salad__tomato { transform-box: view-box; transform-origin: 7.45px 9.45px; }
.la-salad:hover .la-salad__bowl, .la-salad.la-on .la-salad__bowl { animation: la-salad-bowl 1.1s both; }
.la-salad:hover .la-salad__tomato, .la-salad.la-on .la-salad__tomato { animation: la-salad-tomato 1.1s both; }
.la-salad:hover .la-salad__lettuce, .la-salad.la-on .la-salad__lettuce { animation: la-salad-lettuce 1.1s both; }
.la-salad:hover .la-salad__fx-close, .la-salad.la-on .la-salad__fx-close { animation: la-salad-fx-close 1.1s both; }
@keyframes la-salad-bowl {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: none; animation-timing-function: linear; }
  62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-salad-tomato {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: translate(0px, -1px); animation-timing-function: linear; }
  23.25% { transform: translate(-0.38px, -2.56px) rotate(-22.5deg); animation-timing-function: linear; }
  28.5% { transform: translate(-0.71px, -3.68px) rotate(-45deg); animation-timing-function: linear; }
  33.75% { transform: translate(-0.92px, -4.35px) rotate(-67.5deg); animation-timing-function: linear; }
  39% { transform: translate(-1px, -4.58px) rotate(-90deg); animation-timing-function: linear; }
  44.25% { transform: translate(-0.92px, -4.35px) rotate(-112.5deg); animation-timing-function: linear; }
  49.5% { transform: translate(-0.71px, -3.68px) rotate(-135deg); animation-timing-function: linear; }
  54.75% { transform: translate(-0.38px, -2.56px) rotate(-157.5deg); animation-timing-function: linear; }
  60% { transform: translate(0px, 0px) rotate(-180deg); animation-timing-function: steps(1, end); }
  60.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-salad-lettuce {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: translate(0px, -1px); animation-timing-function: linear; }
  23.75% { transform: translate(0.38px, -2.68px) rotate(45deg); animation-timing-function: linear; }
  29.5% { transform: translate(0.71px, -3.89px) rotate(90deg); animation-timing-function: linear; }
  35.25% { transform: translate(0.92px, -4.61px) rotate(135deg); animation-timing-function: linear; }
  41% { transform: translate(1px, -4.85px) rotate(180deg); animation-timing-function: linear; }
  46.75% { transform: translate(0.92px, -4.61px) rotate(225deg); animation-timing-function: linear; }
  52.5% { transform: translate(0.71px, -3.89px) rotate(270deg); animation-timing-function: linear; }
  58.25% { transform: translate(0.38px, -2.68px) rotate(315deg); animation-timing-function: linear; }
  64% { transform: translate(0px, 0px) rotate(360deg); animation-timing-function: steps(1, end); }
  64.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-salad-fx-close {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-salad .la-salad__bowl, .la-salad .la-salad__tomato, .la-salad .la-salad__lettuce, .la-salad .la-salad__fx-close { animation: none !important; } }
`

export function SaladIcon({ size = 24, animate, className, ...props }: SaladIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-salad${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`salad-above-${id}`}>
          <rect x="-6" y="-12" width="36" height="24" />
        </clipPath>
      </defs>
      <g clipPath={`url(#salad-above-${id})`}>
        <g className="la-salad__lettuce">
          <path d="M19.496 12a2.5 2.5 0 0 0 .399-2.214A2 2 0 0 0 20.32 6.5 2 2 0 0 0 19 3a2 2 0 0 0-1.5.68 2 2 0 0 0-3.287.424 2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 12l4-4" />
          <path className="la-salad__fx-close" d="M12 12a4.4 4.4 0 0 0 7.496 0" />
        </g>
        <g className="la-salad__tomato">
          <path d="M9.85 6.907A3.5 3.5 0 0 0 5.05 12" />
          <path className="la-salad__fx-close" d="M5.05 12A3.5 3.5 0 0 0 9.85 6.907" />
        </g>
      </g>
      <g className="la-salad__bowl">
        <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
        <path d="M7 21h10" />
      </g>
    </svg>
  )
}

export default SaladIcon
