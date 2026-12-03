import type { SVGProps } from 'react'

export interface AlignVerticalJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-justify-center__a { transform-box: fill-box; transform-origin: center; }
.la-align-vertical-justify-center__b { transform-box: fill-box; transform-origin: center; }
.la-align-vertical-justify-center:hover .la-align-vertical-justify-center__a, .la-align-vertical-justify-center.la-on .la-align-vertical-justify-center__a { animation: la-align-vertical-justify-center-tilt-a 1.1s ease-in-out both; }
.la-align-vertical-justify-center:hover .la-align-vertical-justify-center__b, .la-align-vertical-justify-center.la-on .la-align-vertical-justify-center__b { animation: la-align-vertical-justify-center-tilt-b 1.1s ease-in-out both; }
@keyframes la-align-vertical-justify-center-tilt-a {
  0%, 100% { transform: none; }
  30% { transform: translateX(-3.5px) rotate(-6deg); }
  62% { transform: translateX(1.93px) rotate(3.3deg); }
  84% { transform: translateX(-0.63px) rotate(-1.08deg); }
}
@keyframes la-align-vertical-justify-center-tilt-b {
  0%, 100% { transform: none; }
  30% { transform: translateX(2.5px) rotate(-6deg); }
  62% { transform: translateX(-1.37px) rotate(3.3deg); }
  84% { transform: translateX(0.45px) rotate(-1.08deg); }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-center .la-align-vertical-justify-center__a, .la-align-vertical-justify-center .la-align-vertical-justify-center__b { animation: none !important; } }
`

export function AlignVerticalJustifyCenterIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyCenterIconProps) {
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
      className={`la-align-vertical-justify-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-center__b" width="14" height="6" x="5" y="16" rx="2" />
      <rect className="la-align-vertical-justify-center__a" width="10" height="6" x="7" y="2" rx="2" />
      <path d="M2 12h20" />
    </svg>
  )
}

export default AlignVerticalJustifyCenterIcon
