import type { SVGProps } from 'react'

export interface SquareDimensionsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Measured: the two corners are a pair of callipers. They close on each other until they meet at nothing, then shoot out until they
// lie against the walls, and the reading comes up: 18, which is exactly how wide the box is. Then they let go and draw back in.
// The last stretch is one jump into the wall, where they are hidden, so the callipers never double its line.
const css = `
.la-square-dimensions .la-square-dimensions__fx-one { opacity: 0; }
.la-square-dimensions .la-square-dimensions__fx-eight { opacity: 0; }
.la-square-dimensions:hover .la-square-dimensions__a, .la-square-dimensions.la-on .la-square-dimensions__a { animation: la-square-dimensions-a 1.2s both, la-square-dimensions-merge 1.2s both; }
.la-square-dimensions:hover .la-square-dimensions__b, .la-square-dimensions.la-on .la-square-dimensions__b { animation: la-square-dimensions-b 1.2s both, la-square-dimensions-merge 1.2s both; }
.la-square-dimensions:hover .la-square-dimensions__fx-one, .la-square-dimensions.la-on .la-square-dimensions__fx-one { animation: la-square-dimensions-one 1.2s both; }
.la-square-dimensions:hover .la-square-dimensions__fx-eight, .la-square-dimensions.la-on .la-square-dimensions__fx-eight { animation: la-square-dimensions-eight 1.2s both; }
@keyframes la-square-dimensions-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 27% { transform: translate(2.5px, 2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { transform: translate(-1.2px, -1.2px); animation-timing-function: steps(1, end); }
  39.5% { transform: translate(-4px, -4px); animation-timing-function: steps(1, end); }
  78% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-square-dimensions-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 27% { transform: translate(-2.5px, -2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { transform: translate(1.2px, 1.2px); animation-timing-function: steps(1, end); }
  39.5% { transform: translate(4px, 4px); animation-timing-function: steps(1, end); }
  78% { transform: translate(1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-square-dimensions-merge {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  39.5% { opacity: 0; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 1; }
}
@keyframes la-square-dimensions-one {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@keyframes la-square-dimensions-eight {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49% { opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dimensions .la-square-dimensions__a, .la-square-dimensions .la-square-dimensions__b, .la-square-dimensions .la-square-dimensions__fx-one, .la-square-dimensions .la-square-dimensions__fx-eight { animation: none !important; } }
`

export function SquareDimensionsIcon({ size = 24, animate, className, ...props }: SquareDimensionsIconProps) {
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
      className={`la-square-dimensions${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-dimensions__a" d="M12 7H7v5" />
      <path className="la-square-dimensions__b" d="M12 17h5v-5" />
      <path className="la-square-dimensions__fx-one" d="M7 9.2 9 8v8" />
      <path className="la-square-dimensions__fx-eight" d="M14.75 11.6a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6 2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4" />
    </svg>
  )
}

export default SquareDimensionsIcon
