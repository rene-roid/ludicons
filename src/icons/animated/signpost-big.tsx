import type { SVGProps } from 'react'

export interface SignpostBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? The left arm swells into a big solid arrow, this way, no, the right one, that way, and then both at
// once, which is what it says.
const css = `
.la-signpost-big .la-signpost-big__fx-lit-l, .la-signpost-big .la-signpost-big__fx-lit-r { opacity: 0; }
.la-signpost-big:hover .la-signpost-big__fx-lit-l, .la-signpost-big.la-on .la-signpost-big__fx-lit-l { animation: la-signpost-big-lit-l 1.15s both; }
.la-signpost-big:hover .la-signpost-big__arm-l, .la-signpost-big.la-on .la-signpost-big__arm-l { animation: la-signpost-big-arm-l 1.15s both; }
.la-signpost-big:hover .la-signpost-big__fx-lit-r, .la-signpost-big.la-on .la-signpost-big__fx-lit-r { animation: la-signpost-big-lit-r 1.15s both; }
.la-signpost-big:hover .la-signpost-big__arm-r, .la-signpost-big.la-on .la-signpost-big__arm-r { animation: la-signpost-big-arm-r 1.15s both; }
@keyframes la-signpost-big-lit-l {
  0% { opacity: 0; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); animation-timing-function: steps(1, end); }
  5.22% { opacity: 1; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.13% { opacity: 1; d: path("M10 8.6L7 8.6L7 11.8L2 7L7 2.2L7 5.4L10 5.4Z"); animation-timing-function: linear; }
  35.65% { opacity: 1; d: path("M10 8.6L7 8.6L7 11.8L2 7L7 2.2L7 5.4L10 5.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.21% { opacity: 1; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); animation-timing-function: steps(1, end); }
  45.22% { opacity: 0; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); animation-timing-function: steps(1, end); }
  64.35% { opacity: 1; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.83% { opacity: 1; d: path("M10 8.6L7 8.6L7 11.8L2 7L7 2.2L7 5.4L10 5.4Z"); animation-timing-function: linear; }
  80.87% { opacity: 1; d: path("M10 8.6L7 8.6L7 11.8L2 7L7 2.2L7 5.4L10 5.4Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.77% { opacity: 1; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 0; d: path("M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z"); }
}
@keyframes la-signpost-big-arm-l {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.22% { opacity: 0; animation-timing-function: steps(1, end); }
  45.22% { opacity: 1; animation-timing-function: steps(1, end); }
  64.35% { opacity: 0; animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 1; }
}
@keyframes la-signpost-big-lit-r {
  0% { opacity: 0; d: path("M14 5L17 5L20 5L22 7L20 9L17 9L14 9Z"); animation-timing-function: steps(1, end); }
  35.65% { opacity: 1; d: path("M14 5L17 5L20 5L22 7L20 9L17 9L14 9Z"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { opacity: 1; d: path("M14 5.4L17 5.4L17 2.2L22 7L17 11.8L17 8.6L14 8.6Z"); animation-timing-function: linear; }
  80.87% { opacity: 1; d: path("M14 5.4L17 5.4L17 2.2L22 7L17 11.8L17 8.6L14 8.6Z"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.77% { opacity: 1; d: path("M14 5L17 5L20 5L22 7L20 9L17 9L14 9Z"); animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 0; d: path("M14 5L17 5L20 5L22 7L20 9L17 9L14 9Z"); }
}
@keyframes la-signpost-big-arm-r {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35.65% { opacity: 0; animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-signpost-big .la-signpost-big__fx-lit-l, .la-signpost-big .la-signpost-big__arm-l, .la-signpost-big .la-signpost-big__fx-lit-r, .la-signpost-big .la-signpost-big__arm-r { animation: none !important; } }
`

export function SignpostBigIcon({ size = 24, animate, className, ...props }: SignpostBigIconProps) {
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
      className={`la-signpost-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-signpost-big__fx-lit-l" fill="currentColor" d="M10 9L7 9L4 9L2 7L4 5L7 5L10 5Z" />
      <path className="la-signpost-big__fx-lit-r" fill="currentColor" d="M14 5L17 5L20 5L22 7L20 9L17 9L14 9Z" />
      <path className="la-signpost-big__arm-l" d="M10 9H4L2 7l2-2h6" />
      <path className="la-signpost-big__arm-r" d="M14 5h6l2 2-2 2h-6" />
      <path d="M10 22V4a2 2 0 1 1 4 0v18" />
      <path d="M8 22h8" />
    </svg>
  )
}

export default SignpostBigIcon
