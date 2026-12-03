import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-justify-center__a { transform-box: fill-box; transform-origin: center; }
.la-align-horizontal-justify-center__b { transform-box: fill-box; transform-origin: center; }
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__a, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__a { animation: la-align-horizontal-justify-center-tilt-a 1.1s ease-in-out both; }
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__b, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__b { animation: la-align-horizontal-justify-center-tilt-b 1.1s ease-in-out both; }
@keyframes la-align-horizontal-justify-center-tilt-a {
  0%, 100% { transform: none; }
  30% { transform: translateY(-2.5px) rotate(6deg); }
  62% { transform: translateY(1.38px) rotate(-3.3deg); }
  84% { transform: translateY(-0.45px) rotate(1.08deg); }
}
@keyframes la-align-horizontal-justify-center-tilt-b {
  0%, 100% { transform: none; }
  30% { transform: translateY(3.5px) rotate(6deg); }
  62% { transform: translateY(-1.93px) rotate(-3.3deg); }
  84% { transform: translateY(0.63px) rotate(1.08deg); }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-center .la-align-horizontal-justify-center__a, .la-align-horizontal-justify-center .la-align-horizontal-justify-center__b { animation: none !important; } }
`

export function AlignHorizontalJustifyCenterIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyCenterIconProps) {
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
      className={`la-align-horizontal-justify-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-center__a" width="6" height="14" x="2" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-center__b" width="6" height="10" x="16" y="7" rx="2" />
      <path d="M12 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyCenterIcon
