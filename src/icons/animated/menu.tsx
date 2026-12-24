import { type SVGProps } from 'react'

export interface MenuIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open and close: the top and bottom lines swing together into a bold X while the middle one draws in to
// nothing between them; the X holds a beat, then opens back out into the menu.
const css = `
.la-menu .la-menu__top { transform-box: view-box; transform-origin: 12px 5px; }
.la-menu .la-menu__bottom { transform-box: view-box; transform-origin: 12px 19px; }
.la-menu:hover .la-menu__top, .la-menu.la-on .la-menu__top { animation: la-menu-top 0.9s both; }
.la-menu:hover .la-menu__bottom, .la-menu.la-on .la-menu__bottom { animation: la-menu-bottom 0.9s both; }
.la-menu:hover .la-menu__middle, .la-menu.la-on .la-menu__middle { animation: la-menu-middle 0.9s both; }
@keyframes la-menu-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 53.33% { transform: translateY(7px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-menu-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33%, 53.33% { transform: translateY(-7px) rotate(-45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-menu-middle {
  0% { stroke-dasharray: 17 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.89%, 66.67% { stroke-dasharray: .1 30; stroke-dashoffset: -7.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.11%, 100% { stroke-dasharray: 17 30; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-menu .la-menu__top, .la-menu .la-menu__bottom, .la-menu .la-menu__middle { animation: none !important; } }
`

export function MenuIcon({ size = 24, animate, className, ...props }: MenuIconProps) {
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
      className={`la-menu${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-menu__top" d="M4 5h16" />
      <path className="la-menu__middle" d="M4 12h16" />
      <path className="la-menu__bottom" d="M4 19h16" />
    </svg>
  )
}

export default MenuIcon
