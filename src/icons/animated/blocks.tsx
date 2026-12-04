import type { SVGProps } from 'react'

export interface BlocksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing with blocks: the loose block is picked up (it lifts and tilts back), tossed so it tumbles a quarter turn in
// the air (a little past the top edge, so overflow is visible), and drops back into its spot with a thud and a small
// rebound; the L-shaped stack under it jolts from the impact. A square, so the quarter turn ends identical.
const css = `
.la-blocks { overflow: visible; }
.la-blocks .la-blocks__block { transform-box: fill-box; transform-origin: center; }
.la-blocks .la-blocks__stack { transform-box: view-box; transform-origin: 10px 22px; }
.la-blocks:hover .la-blocks__block, .la-blocks.la-on .la-blocks__block { animation: la-blocks-toss 1.1s both; }
.la-blocks:hover .la-blocks__stack, .la-blocks.la-on .la-blocks__stack { animation: la-blocks-jolt 1.1s both; }
@keyframes la-blocks-toss {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translate(-.6px, -1.4px) rotate(-14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translate(-1.3px, -3.2px) rotate(48deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: translate(0, 0) rotate(90deg); animation-timing-function: ease-out; }
  60% { transform: translate(0, -1.1px) rotate(94deg); animation-timing-function: ease-in; }
  68% { transform: translate(0, 0) rotate(90deg); animation-timing-function: ease-out; }
  74% { transform: translate(0, -.3px) rotate(89deg); animation-timing-function: ease-in; }
  80% { transform: translate(0, 0) rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-blocks-jolt {
  0%, 51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: translateY(.6px) rotate(1deg); animation-timing-function: ease-in-out; }
  62% { transform: translateY(-.3px) rotate(-.6deg); animation-timing-function: ease-in-out; }
  68% { transform: translateY(.25px) rotate(.3deg); animation-timing-function: ease-in-out; }
  74% { transform: translateY(-.05px); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-blocks .la-blocks__block, .la-blocks .la-blocks__stack { animation: none !important; } }
`

export function BlocksIcon({ size = 24, animate, className, ...props }: BlocksIconProps) {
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
      className={`la-blocks${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-blocks__stack" d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" />
      <rect className="la-blocks__block" x="14" y="2" width="8" height="8" rx="1" />
    </svg>
  )
}

export default BlocksIcon
