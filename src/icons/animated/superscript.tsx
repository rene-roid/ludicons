import type { SVGProps } from 'react'

export interface SuperscriptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The little 2 sinks down beside the x, crouches, then is launched up above the line into its place; the kick pushes the x down.
const css = `
.la-superscript:hover .la-superscript__x, .la-superscript.la-on .la-superscript__x { animation: la-superscript-x 1s both; }
.la-superscript:hover .la-superscript__two, .la-superscript.la-on .la-superscript__two { animation: la-superscript-two 1s both; }
@keyframes la-superscript-x {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  50%, 58% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-superscript-two {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28% { transform: translateY(8px); animation-timing-function: ease-in-out; }
  40% { transform: translateY(9.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-superscript .la-superscript__x, .la-superscript .la-superscript__two { animation: none !important; } }
`

export function SuperscriptIcon({ size = 24, animate, className, ...props }: SuperscriptIconProps) {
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
      className={`la-superscript${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-superscript__x">
        <path d="m4 19 8-8" />
        <path d="m12 19-8-8" />
      </g>
      <path className="la-superscript__two" d="M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" />
    </svg>
  )
}

export default SuperscriptIcon
