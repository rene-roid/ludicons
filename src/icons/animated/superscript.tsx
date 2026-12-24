import type { SVGProps } from 'react'

export interface SuperscriptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set as superscript: the 2 goes back to a plain full-size figure on the same line as the x, stands there for a beat,
// and is then set small above the line. Its stroke thins as it grows, so its weight never changes.
const css = `
.la-superscript .la-superscript__two { transform-box: view-box; transform-origin: 0 0; }
.la-superscript:hover .la-superscript__two, .la-superscript.la-on .la-superscript__two { animation: la-superscript-two 0.9s both; }
@keyframes la-superscript-two {
  0% { transform: translate(0px, 0px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.44%, 52.22% { transform: translate(-6.3px, 2.8px) scale(1.35); stroke-width: 1.48px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  93.33%, 100% { transform: translate(0px, 0px) scale(1); stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-superscript .la-superscript__two { animation: none !important; } }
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
      <path d="m4 19 8-8" />
      <path d="m12 19-8-8" />
      <path className="la-superscript__two" d="M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" />
    </svg>
  )
}

export default SuperscriptIcon
