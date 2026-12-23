import type { SVGProps } from 'react'

export interface CircleLetterPOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Parking again, then not: circle-off's slash pulls back up into its top-left end and the ring and the P heal whole behind
// it; the freed P jumps up, and hangs there until the slash swipes back down through it, drives it home and cuts everything
// open again, the whole sign giving a pixel under the blow. The missing pieces are stand-ins shown with steps() at the
// moments the slash's tip passes them.
const css = `
.la-circle-letter-p-off .la-circle-letter-p-off__fx-gap-tl, .la-circle-letter-p-off .la-circle-letter-p-off__fx-gap-br, .la-circle-letter-p-off .la-circle-letter-p-off__fx-whole { opacity: 0; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__sign, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__sign { animation: la-circle-letter-p-off-give 1s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__slash, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__slash { animation: la-circle-letter-p-off-slash 1s both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-gap-br, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-gap-br { animation: la-circle-letter-p-off-heal-br 1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-gap-tl, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-gap-tl { animation: la-circle-letter-p-off-heal-tl 1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__cut, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__cut { animation: la-circle-letter-p-off-cut 1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__fx-whole, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__fx-whole { animation: la-circle-letter-p-off-whole 1s steps(1, end) both; }
.la-circle-letter-p-off:hover .la-circle-letter-p-off__glyph, .la-circle-letter-p-off.la-on .la-circle-letter-p-off__glyph { animation: la-circle-letter-p-off-jump 1s both; }
@keyframes la-circle-letter-p-off-give {
  0%, 63% { transform: none; animation-timing-function: steps(1, start); }
  64%, 74% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-circle-letter-p-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-letter-p-off-heal-br { 0% { opacity: 0; } 11.2% { opacity: 1; } 63.2%, 100% { opacity: 0; } }
@keyframes la-circle-letter-p-off-heal-tl { 0% { opacity: 0; } 19.4% { opacity: 1; } 57.3%, 100% { opacity: 0; } }
@keyframes la-circle-letter-p-off-whole { 0% { opacity: 0; } 16.9% { opacity: 1; } 60.4%, 100% { opacity: 0; } }
@keyframes la-circle-letter-p-off-cut { 0% { opacity: 1; } 16.9% { opacity: 0; } 60.4%, 100% { opacity: 1; } }
@keyframes la-circle-letter-p-off-jump {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 57% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-p-off .la-circle-letter-p-off__sign, .la-circle-letter-p-off .la-circle-letter-p-off__slash, .la-circle-letter-p-off .la-circle-letter-p-off__fx-gap-br, .la-circle-letter-p-off .la-circle-letter-p-off__fx-gap-tl, .la-circle-letter-p-off .la-circle-letter-p-off__cut, .la-circle-letter-p-off .la-circle-letter-p-off__fx-whole, .la-circle-letter-p-off .la-circle-letter-p-off__glyph { animation: none !important; } }
`

export function CircleLetterPOffIcon({ size = 24, animate, className, ...props }: CircleLetterPOffIconProps) {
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
      className={`la-circle-letter-p-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-letter-p-off__sign">
        <g className="la-circle-letter-p-off__cut">
          <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
          <path d="M9 14.657V16" />
        </g>
        <g className="la-circle-letter-p-off__glyph">
          <path className="la-circle-letter-p-off__fx-whole" d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
        </g>
        <path d="M15.652 21.31A10 10 0 0 1 2.691 8.348" />
        <path d="M4.929 4.929a10 10 0 0 1 16.729 4.483 10 10 0 0 1-2.588 9.658" />
        {/* the rest of the ring, shown only while the slash is away */}
        <path className="la-circle-letter-p-off__fx-gap-tl" d="M2.691 8.348A10 10 0 0 1 4.929 4.929" />
        <path className="la-circle-letter-p-off__fx-gap-br" d="M19.07 19.07A10 10 0 0 1 15.652 21.31" />
        <path className="la-circle-letter-p-off__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default CircleLetterPOffIcon
