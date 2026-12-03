import type { SVGProps } from 'react'

export interface AlignHorizontalSpaceBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__box-a, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__box-a { animation: la-align-horizontal-space-between-fly-a .8s both; }
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__box-b, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__box-b { animation: la-align-horizontal-space-between-fly-b .8s both; }
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__rail-a, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__rail-a { animation: la-align-horizontal-space-between-hit-a .8s ease-out both; }
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__rail-b, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__rail-b { animation: la-align-horizontal-space-between-hit-b .8s ease-out both; }
@keyframes la-align-horizontal-space-between-fly-a {
  0% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  38% { transform: none; animation-timing-function: ease-out; }
  52% { transform: translateX(0.6px); animation-timing-function: ease-in; }
  66%, 100% { transform: none; }
}
@keyframes la-align-horizontal-space-between-fly-b {
  0% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  38% { transform: none; animation-timing-function: ease-out; }
  52% { transform: translateX(-0.6px); animation-timing-function: ease-in; }
  66%, 100% { transform: none; }
}
@keyframes la-align-horizontal-space-between-hit-a {
  0%, 34%, 58%, 100% { transform: none; }
  44% { transform: translateX(-0.8px); }
}
@keyframes la-align-horizontal-space-between-hit-b {
  0%, 34%, 58%, 100% { transform: none; }
  44% { transform: translateX(0.8px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-space-between .la-align-horizontal-space-between__box-a, .la-align-horizontal-space-between .la-align-horizontal-space-between__box-b, .la-align-horizontal-space-between .la-align-horizontal-space-between__rail-a, .la-align-horizontal-space-between .la-align-horizontal-space-between__rail-b { animation: none !important; } }
`

export function AlignHorizontalSpaceBetweenIcon({ size = 24, animate, className, ...props }: AlignHorizontalSpaceBetweenIconProps) {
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
      className={`la-align-horizontal-space-between${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-space-between__box-a" width="6" height="14" x="3" y="5" rx="2" />
      <rect className="la-align-horizontal-space-between__box-b" width="6" height="10" x="15" y="7" rx="2" />
      <path className="la-align-horizontal-space-between__rail-a" d="M3 2v20" />
      <path className="la-align-horizontal-space-between__rail-b" d="M21 2v20" />
    </svg>
  )
}

export default AlignHorizontalSpaceBetweenIcon
