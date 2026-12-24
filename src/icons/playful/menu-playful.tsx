import type { SVGProps } from 'react'

export interface MenuPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It really is a hamburger: the lines swell into a bun with a wavy leaf of lettuce between the halves, the top is
// pressed down and its seeds pop out, and then it all flattens back into three plain lines.
const css = `
.la-menu-playful .la-menu-playful__fx-seeds { opacity: 0; }
.la-menu-playful .la-menu-playful__fx-burger { opacity: 0; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top, .la-menu-playful.la-on .la-menu-playful__fx-burger-top { animation: la-menu-playful-top 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-leaf, .la-menu-playful.la-on .la-menu-playful__fx-burger-leaf { animation: la-menu-playful-leaf 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-bottom, .la-menu-playful.la-on .la-menu-playful__fx-burger-bottom { animation: la-menu-playful-bottom 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-burger, .la-menu-playful.la-on .la-menu-playful__fx-burger { animation: la-menu-playful-burger-show 1.2s both; }
.la-menu-playful:hover .la-menu-playful__lines, .la-menu-playful.la-on .la-menu-playful__lines { animation: la-menu-playful-lines-hide 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-seeds, .la-menu-playful.la-on .la-menu-playful__fx-seeds { animation: la-menu-playful-seeds 1.2s both; }
@keyframes la-menu-playful-top {
  0% { d: path("M4 5C4 5 7.6 5 12 5C16.4 5 20 5 20 5Z"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.67% { d: path("M3 8C3 3 7.05 1.5 12 1.5C16.95 1.5 21 3 21 8Z"); animation-timing-function: linear; }
  35.83% { d: path("M3 8C3 3 7.05 1.5 12 1.5C16.95 1.5 21 3 21 8Z"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67% { d: path("M3 9C3 4 7.05 2.5 12 2.5C16.95 2.5 21 4 21 9Z"); animation-timing-function: linear; }
  70.83% { d: path("M3 9C3 4 7.05 2.5 12 2.5C16.95 2.5 21 4 21 9Z"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { d: path("M4 5C4 5 7.6 5 12 5C16.4 5 20 5 20 5Z"); }
}
@keyframes la-menu-playful-leaf {
  0% { d: path("M4 12C4.9 12 5.1 12 6 12C6.9 12 7.1 12 8 12C8.9 12 9.1 12 10 12C10.9 12 11.1 12 12 12C12.9 12 13.1 12 14 12C14.9 12 15.1 12 16 12C16.9 12 17.1 12 18 12C18.9 12 19.1 12 20 12"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.67% { d: path("M3 11C4.01 11 4.24 13 5.25 13C6.26 13 6.49 11 7.5 11C8.51 11 8.74 13 9.75 13C10.76 13 10.99 11 12 11C13.01 11 13.24 13 14.25 13C15.26 13 15.49 11 16.5 11C17.51 11 17.74 13 18.75 13C19.76 13 19.99 11 21 11"); animation-timing-function: linear; }
  35.83% { d: path("M3 11C4.01 11 4.24 13 5.25 13C6.26 13 6.49 11 7.5 11C8.51 11 8.74 13 9.75 13C10.76 13 10.99 11 12 11C13.01 11 13.24 13 14.25 13C15.26 13 15.49 11 16.5 11C17.51 11 17.74 13 18.75 13C19.76 13 19.99 11 21 11"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67% { d: path("M2.6 11.9C3.66 11.9 3.89 14.1 4.95 14.1C6.01 14.1 6.24 11.9 7.3 11.9C8.36 11.9 8.59 14.1 9.65 14.1C10.71 14.1 10.94 11.9 12 11.9C13.06 11.9 13.29 14.1 14.35 14.1C15.41 14.1 15.64 11.9 16.7 11.9C17.76 11.9 17.99 14.1 19.05 14.1C20.11 14.1 20.34 11.9 21.4 11.9"); animation-timing-function: linear; }
  70.83% { d: path("M2.6 11.9C3.66 11.9 3.89 14.1 4.95 14.1C6.01 14.1 6.24 11.9 7.3 11.9C8.36 11.9 8.59 14.1 9.65 14.1C10.71 14.1 10.94 11.9 12 11.9C13.06 11.9 13.29 14.1 14.35 14.1C15.41 14.1 15.64 11.9 16.7 11.9C17.76 11.9 17.99 14.1 19.05 14.1C20.11 14.1 20.34 11.9 21.4 11.9"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { d: path("M4 12C4.9 12 5.1 12 6 12C6.9 12 7.1 12 8 12C8.9 12 9.1 12 10 12C10.9 12 11.1 12 12 12C12.9 12 13.1 12 14 12C14.9 12 15.1 12 16 12C16.9 12 17.1 12 18 12C18.9 12 19.1 12 20 12"); }
}
@keyframes la-menu-playful-bottom {
  0% { d: path("M4 19C4 19 5.6 19 7.2 19L16.8 19C18.4 19 20 19 20 19Z"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.67% { d: path("M3 19C3 20.8 4.8 21 6.6 21L17.4 21C19.2 21 21 20.8 21 19Z"); animation-timing-function: linear; }
  70.83% { d: path("M3 19C3 20.8 4.8 21 6.6 21L17.4 21C19.2 21 21 20.8 21 19Z"); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { d: path("M4 19C4 19 5.6 19 7.2 19L16.8 19C18.4 19 20 19 20 19Z"); }
}
@keyframes la-menu-playful-burger-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-menu-playful-lines-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.83% { opacity: 0; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 1; }
}
@keyframes la-menu-playful-seeds {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-menu-playful .la-menu-playful__fx-burger-top, .la-menu-playful .la-menu-playful__fx-burger-leaf, .la-menu-playful .la-menu-playful__fx-burger-bottom, .la-menu-playful .la-menu-playful__fx-burger, .la-menu-playful .la-menu-playful__lines, .la-menu-playful .la-menu-playful__fx-seeds { animation: none !important; } }
`

export function MenuPlayfulIcon({ size = 24, animate, className, ...props }: MenuPlayfulIconProps) {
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
      className={`la-menu-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-menu-playful__lines">
        <path d="M4 5h16" />
        <path d="M4 12h16" />
        <path d="M4 19h16" />
      </g>
      <g className="la-menu-playful__fx-burger">
        <path className="la-menu-playful__fx-burger-top" d="M4 5C4 5 7.6 5 12 5C16.4 5 20 5 20 5Z" />
        <path className="la-menu-playful__fx-burger-leaf" d="M4 12C4.9 12 5.1 12 6 12C6.9 12 7.1 12 8 12C8.9 12 9.1 12 10 12C10.9 12 11.1 12 12 12C12.9 12 13.1 12 14 12C14.9 12 15.1 12 16 12C16.9 12 17.1 12 18 12C18.9 12 19.1 12 20 12" />
        <path className="la-menu-playful__fx-burger-bottom" d="M4 19C4 19 5.6 19 7.2 19L16.8 19C18.4 19 20 19 20 19Z" />
        <path className="la-menu-playful__fx-seeds" strokeWidth={1.6} d="M8.4 6.6h.01M12 5.4h.01M15.6 6.6h.01" />
      </g>
    </svg>
  )
}

export default MenuPlayfulIcon
