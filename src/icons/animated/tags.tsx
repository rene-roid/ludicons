import type { SVGProps } from 'react'

export interface TagsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two tags on one string: the front one is flicked up on its hole, falls back and knocks against the one behind, which
// swings away on the same hole and drifts back.
const css = `
.la-tags__front, .la-tags__back { transform-box: view-box; transform-origin: 10.5px 6.5px; }
.la-tags:hover .la-tags__front, .la-tags.la-on .la-tags__front { animation: la-tags-flick 1.1s linear both; }
.la-tags:hover .la-tags__back, .la-tags.la-on .la-tags__back { animation: la-tags-knock 1.1s linear both; }
@keyframes la-tags-flick {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 34% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@keyframes la-tags-knock {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 64% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tags .la-tags__front, .la-tags .la-tags__back { animation: none !important; } }
`

export function TagsIcon({ size = 24, animate, className, ...props }: TagsIconProps) {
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
      className={`la-tags${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-tags__back">
        <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
      </g>
      <g className="la-tags__front">
        <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
        <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
      </g>
    </svg>
  )
}

export default TagsIcon
