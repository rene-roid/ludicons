import type { SVGProps } from 'react'

export interface Columns3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging the first pane wider: its divider is drawn back a little, then dragged 3.5u to the right; when it gets
// within 4.5u of the second divider it starts pushing it along (a pane never gets narrower than that), so the
// second divider is shoved 2u toward the wall; held, then both are eased back to even thirds, the first leading.
// Every line stays at least 2.5u clear of its neighbours, so the panes never fuse into a doubled bar.
const css = `
.la-columns-3:hover .la-columns-3__left, .la-columns-3.la-on .la-columns-3__left { animation: la-columns-3-left 1.2s both; }
.la-columns-3:hover .la-columns-3__right, .la-columns-3.la-on .la-columns-3__right { animation: la-columns-3-right 1.2s both; }
@keyframes la-columns-3-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  10% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  36%, 58% { transform: translateX(3.5px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-columns-3-right {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  37%, 60% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-3 .la-columns-3__left, .la-columns-3 .la-columns-3__right { animation: none !important; } }
`

export function Columns3Icon({ size = 24, animate, className, ...props }: Columns3IconProps) {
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
      className={`la-columns-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-columns-3__left" d="M9 3v18" />
      <path className="la-columns-3__right" d="M15 3v18" />
    </svg>
  )
}

export default Columns3Icon
