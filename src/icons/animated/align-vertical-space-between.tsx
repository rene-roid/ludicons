import type { SVGProps } from 'react'

export interface AlignVerticalSpaceBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-space-between:hover .la-align-vertical-space-between__box-a, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__box-a { animation: la-align-vertical-space-between-fly-a .8s both; }
.la-align-vertical-space-between:hover .la-align-vertical-space-between__box-b, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__box-b { animation: la-align-vertical-space-between-fly-b .8s both; }
.la-align-vertical-space-between:hover .la-align-vertical-space-between__rail-a, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__rail-a { animation: la-align-vertical-space-between-hit-a .8s ease-out both; }
.la-align-vertical-space-between:hover .la-align-vertical-space-between__rail-b, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__rail-b { animation: la-align-vertical-space-between-hit-b .8s ease-out both; }
@keyframes la-align-vertical-space-between-fly-a {
  0% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  38% { transform: none; animation-timing-function: ease-out; }
  52% { transform: translateY(0.6px); animation-timing-function: ease-in; }
  66%, 100% { transform: none; }
}
@keyframes la-align-vertical-space-between-fly-b {
  0% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  38% { transform: none; animation-timing-function: ease-out; }
  52% { transform: translateY(-0.6px); animation-timing-function: ease-in; }
  66%, 100% { transform: none; }
}
@keyframes la-align-vertical-space-between-hit-a {
  0%, 34%, 58%, 100% { transform: none; }
  44% { transform: translateY(-0.8px); }
}
@keyframes la-align-vertical-space-between-hit-b {
  0%, 34%, 58%, 100% { transform: none; }
  44% { transform: translateY(0.8px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-space-between .la-align-vertical-space-between__box-a, .la-align-vertical-space-between .la-align-vertical-space-between__box-b, .la-align-vertical-space-between .la-align-vertical-space-between__rail-a, .la-align-vertical-space-between .la-align-vertical-space-between__rail-b { animation: none !important; } }
`

export function AlignVerticalSpaceBetweenIcon({ size = 24, animate, className, ...props }: AlignVerticalSpaceBetweenIconProps) {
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
      className={`la-align-vertical-space-between${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-space-between__box-b" width="14" height="6" x="5" y="15" rx="2" />
      <rect className="la-align-vertical-space-between__box-a" width="10" height="6" x="7" y="3" rx="2" />
      <path className="la-align-vertical-space-between__rail-b" d="M2 21h20" />
      <path className="la-align-vertical-space-between__rail-a" d="M2 3h20" />
    </svg>
  )
}

export default AlignVerticalSpaceBetweenIcon
