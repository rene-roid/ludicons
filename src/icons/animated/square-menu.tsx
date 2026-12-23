import type { SVGProps } from 'react'

export interface SquareMenuIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The menu button is toggled: the top and bottom lines swing together into a close X while the middle one draws in to
// nothing between them; the X holds a beat, then opens back out into the menu.
const css = `
.la-square-menu .la-square-menu__top { transform-box: view-box; transform-origin: 12px 8px; }
.la-square-menu .la-square-menu__bottom { transform-box: view-box; transform-origin: 12px 16px; }
.la-square-menu:hover .la-square-menu__top, .la-square-menu.la-on .la-square-menu__top { animation: la-square-menu-top 1.05s both; }
.la-square-menu:hover .la-square-menu__bottom, .la-square-menu.la-on .la-square-menu__bottom { animation: la-square-menu-bottom 1.05s both; }
.la-square-menu:hover .la-square-menu__middle, .la-square-menu.la-on .la-square-menu__middle { animation: la-square-menu-middle 1.05s both; }
@keyframes la-square-menu-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  34%, 52% { transform: translateY(4px) rotate(45deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-menu-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  34%, 52% { transform: translateY(-4px) rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-menu-middle {
  0% { stroke-dasharray: 11 30; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  20%, 64% { stroke-dasharray: 0.1 30; stroke-dashoffset: -4.95; animation-timing-function: ease-out; }
  86%, 100% { stroke-dasharray: 11 30; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-menu .la-square-menu__top, .la-square-menu .la-square-menu__bottom, .la-square-menu .la-square-menu__middle { animation: none !important; } }
`

export function SquareMenuIcon({ size = 24, animate, className, ...props }: SquareMenuIconProps) {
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
      className={`la-square-menu${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-menu__top" d="M7 8h10" />
      <path className="la-square-menu__middle" d="M7 12h10" />
      <path className="la-square-menu__bottom" d="M7 16h10" />
    </svg>
  )
}

export default SquareMenuIcon
