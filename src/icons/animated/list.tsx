import type { SVGProps } from 'react'

export interface ListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bullet points: the lines are reeled in to stubs beside their bullets, then the bullets draw back and knock their lines out
// again, one after the other down the list.
const css = `
.la-list:hover .la-list__line-1, .la-list.la-on .la-list__line-1 { animation: la-list-shoot-1 1s linear both; }
.la-list:hover .la-list__line-2, .la-list.la-on .la-list__line-2 { animation: la-list-shoot-2 1s linear both; }
.la-list:hover .la-list__line-3, .la-list.la-on .la-list__line-3 { animation: la-list-shoot-3 1s linear both; }
.la-list:hover .la-list__bullet-1, .la-list.la-on .la-list__bullet-1 { animation: la-list-knock-1 1s linear both; }
.la-list:hover .la-list__bullet-2, .la-list.la-on .la-list__bullet-2 { animation: la-list-knock-2 1s linear both; }
.la-list:hover .la-list__bullet-3, .la-list.la-on .la-list__bullet-3 { animation: la-list-knock-3 1s linear both; }
@keyframes la-list-shoot-1 {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 42% { stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  75%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-shoot-2 {
  0%, 3% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33%, 54% { stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  87%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-shoot-3 {
  0%, 6% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 66% { stroke-dasharray: .12 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  99%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-knock-1 {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42% { transform: translateX(3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-list-knock-2 {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: translateX(3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-list-knock-3 {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateX(3px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list .la-list__line-1, .la-list .la-list__line-2, .la-list .la-list__line-3, .la-list .la-list__bullet-1, .la-list .la-list__bullet-2, .la-list .la-list__bullet-3 { animation: none !important; } }
`

export function ListIcon({ size = 24, animate, className, ...props }: ListIconProps) {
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
      className={`la-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list__bullet-1" d="M3 5h.01" />
      <path className="la-list__bullet-2" d="M3 12h.01" />
      <path className="la-list__bullet-3" d="M3 19h.01" />
      <path className="la-list__line-1" pathLength={1} d="M8 5h13" />
      <path className="la-list__line-2" pathLength={1} d="M8 12h13" />
      <path className="la-list__line-3" pathLength={1} d="M8 19h13" />
    </svg>
  )
}

export default ListIcon
