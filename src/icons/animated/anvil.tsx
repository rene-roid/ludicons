import type { SVGProps } from 'react'

export interface AnvilIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-anvil:hover .la-anvil__top, .la-anvil.la-on .la-anvil__top { animation: la-anvil-clang 1s ease-out both; }
.la-anvil:hover .la-anvil__base, .la-anvil.la-on .la-anvil__base { animation: la-anvil-thud 1s ease-out both; }
@keyframes la-anvil-clang {
  0%, 44%, 92%, 100% { transform: none; }
  6%, 52% { transform: translateY(1.3px); }
  14%, 60% { transform: translate(-.5px, .2px); }
  22%, 68% { transform: translateX(.5px); }
  30%, 76% { transform: translateX(-.3px); }
  38%, 84% { transform: translateX(.15px); }
}
@keyframes la-anvil-thud {
  0%, 18%, 46%, 64%, 100% { transform: none; }
  8%, 54% { transform: translateY(.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-anvil .la-anvil__top, .la-anvil .la-anvil__base { animation: none !important; } }
`

export function AnvilIcon({ size = 24, animate, className, ...props }: AnvilIconProps) {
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
      className={`la-anvil${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-anvil__top">
        <path d="M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4" />
        <path d="M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z" />
      </g>
      <path d="M9 12v5" />
      <path d="M15 12v5" />
      <path className="la-anvil__base" d="M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1" />
    </svg>
  )
}

export default AnvilIcon
