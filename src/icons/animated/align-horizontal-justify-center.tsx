import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed to the middle: both boxes slim down and pull in tight against the centre line, then ease back out to full
// size.
const css = `
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__box-a, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__box-a { animation: la-align-horizontal-justify-center-box-a .9s both; }
.la-align-horizontal-justify-center:hover .la-align-horizontal-justify-center__box-b, .la-align-horizontal-justify-center.la-on .la-align-horizontal-justify-center__box-b { animation: la-align-horizontal-justify-center-box-b .9s both; }
@keyframes la-align-horizontal-justify-center-box-a {
  0% { x: 2px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 5.6px; y: 5px; width: 3px; height: 14px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 2px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-justify-center-box-b {
  0% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 15.4px; y: 7px; width: 3px; height: 10px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 16px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-center .la-align-horizontal-justify-center__box-a, .la-align-horizontal-justify-center .la-align-horizontal-justify-center__box-b { animation: none !important; } }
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
      <rect className="la-align-horizontal-justify-center__box-a" width="6" height="14" x="2" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-center__box-b" width="6" height="10" x="16" y="7" rx="2" />
      <path d="M12 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyCenterIcon
