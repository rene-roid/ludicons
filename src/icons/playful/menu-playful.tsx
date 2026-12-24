import type { SVGProps } from 'react'

export interface MenuPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It really is a hamburger: the lines swell into a bun with a wavy leaf of lettuce between the halves, the top is
// pressed down and its seeds pop out, and then it all flattens back into three plain lines.
const css = `
.la-menu-playful .la-menu-playful__fx-stack { opacity: 0; }
.la-menu-playful .la-menu-playful__fx-seeds { opacity: 0; }
.la-menu-playful .la-menu-playful__fx-burger { opacity: 0; }
.la-menu-playful:hover .la-menu-playful__fx-burger, .la-menu-playful.la-on .la-menu-playful__fx-burger { animation: la-menu-playful-burger-show 1.2s both; }
.la-menu-playful:hover .la-menu-playful__lines, .la-menu-playful.la-on .la-menu-playful__lines { animation: la-menu-playful-lines-hide 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-seeds, .la-menu-playful.la-on .la-menu-playful__fx-seeds { animation: la-menu-playful-seeds 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-press, .la-menu-playful.la-on .la-menu-playful__fx-burger-press { animation: la-menu-playful-press 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-stack, .la-menu-playful.la-on .la-menu-playful__fx-stack { animation: la-menu-playful-poses 1.2s steps(1, end) both; }
@keyframes la-menu-playful-burger-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-menu-playful-lines-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 1; }
}
@keyframes la-menu-playful-seeds {
  0% { opacity: 0; stroke-width: 0px; animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; stroke-width: 0px; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  48.33%, 65.83% { opacity: 1; stroke-width: 1.6px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  75% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-menu-playful-press {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67%, 72.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-menu-playful-poses {
  0% { opacity: 0; transform: none; }
  1% { opacity: 1; transform: translateX(0px); }
  2.48% { opacity: 1; transform: translateX(-40px); }
  4.02% { opacity: 1; transform: translateX(-80px); }
  5.12% { opacity: 1; transform: translateX(-120px); }
  6.2% { opacity: 1; transform: translateX(-160px); }
  7.42% { opacity: 1; transform: translateX(-200px); }
  8.98% { opacity: 1; transform: translateX(-240px); }
  11.16% { opacity: 1; transform: translateX(-280px); }
  15.02% { opacity: 1; transform: translateX(-320px); }
  72.5% { opacity: 1; transform: translateX(-360px); }
  73.89% { opacity: 1; transform: translateX(-400px); }
  75.28% { opacity: 1; transform: translateX(-280px); }
  76.67% { opacity: 1; transform: translateX(-240px); }
  78.06% { opacity: 1; transform: translateX(-200px); }
  79.44% { opacity: 1; transform: translateX(-160px); }
  80.83% { opacity: 1; transform: translateX(-120px); }
  82.22% { opacity: 1; transform: translateX(-80px); }
  83.61% { opacity: 1; transform: translateX(-440px); }
  85% { opacity: 1; transform: translateX(-40px); }
  86.39% { opacity: 1; transform: translateX(-480px); }
  87.78% { opacity: 1; transform: translateX(-520px); }
  89.17% { opacity: 1; transform: translateX(-560px); }
  90.56% { opacity: 1; transform: translateX(-600px); }
  91.94% { opacity: 1; transform: translateX(0px); }
  93.33%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-menu-playful .la-menu-playful__fx-stack, .la-menu-playful .la-menu-playful__fx-burger, .la-menu-playful .la-menu-playful__lines, .la-menu-playful .la-menu-playful__fx-seeds, .la-menu-playful .la-menu-playful__fx-burger-press { animation: none !important; } }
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
        <g className="la-menu-playful__fx-burger-press">
          <path className="la-menu-playful__fx-stack" d="M4 5C4 5 7.6 5 12 5C16.4 5 20 5 20 5ZM4 12C4.9 12 5.1 12 6 12C6.9 12 7.1 12 8 12C8.9 12 9.1 12 10 12C10.9 12 11.1 12 12 12C12.9 12 13.1 12 14 12C14.9 12 15.1 12 16 12C16.9 12 17.1 12 18 12C18.9 12 19.1 12 20 12M4 19C4 19 5.6 19 7.2 19L16.8 19C18.4 19 20 19 20 19ZM43.9 5.3C43.9 4.8 47.55 4.65 52 4.65C56.45 4.65 60.1 4.8 60.1 5.3ZM43.9 11.9C44.81 11.9 45.01 12.1 45.93 12.1C46.84 12.1 47.04 11.9 47.95 11.9C48.86 11.9 49.06 12.1 49.98 12.1C50.89 12.1 51.09 11.9 52 11.9C52.91 11.9 53.11 12.1 54.02 12.1C54.94 12.1 55.14 11.9 56.05 11.9C56.96 11.9 57.16 12.1 58.07 12.1C58.99 12.1 59.19 11.9 60.1 11.9M43.9 19C43.9 19.18 45.52 19.2 47.14 19.2L56.86 19.2C58.48 19.2 60.1 19.18 60.1 19ZM83.78 5.67C83.78 4.55 87.48 4.21 92 4.21C96.52 4.21 100.22 4.55 100.22 5.67ZM83.78 11.78C84.7 11.78 84.91 12.22 85.83 12.22C86.76 12.22 86.96 11.78 87.89 11.78C88.81 11.78 89.02 12.22 89.94 12.22C90.87 12.22 91.08 11.78 92 11.78C92.92 11.78 93.13 12.22 94.06 12.22C94.98 12.22 95.19 11.78 96.11 11.78C97.04 11.78 97.24 12.22 98.17 12.22C99.09 12.22 99.3 11.78 100.22 11.78M83.78 19C83.78 19.4 85.42 19.45 87.07 19.45L96.93 19.45C98.58 19.45 100.22 19.4 100.22 19ZM123.68 5.97C123.68 4.35 127.42 3.87 132 3.87C136.58 3.87 140.32 4.35 140.32 5.97ZM123.68 11.68C124.61 11.68 124.82 12.32 125.76 12.32C126.69 12.32 126.9 11.68 127.84 11.68C128.77 11.68 128.98 12.32 129.92 12.32C130.85 12.32 131.06 11.68 132 11.68C132.94 11.68 133.15 12.32 134.08 12.32C135.02 12.32 135.23 11.68 136.16 11.68C137.1 11.68 137.31 12.32 138.24 12.32C139.18 12.32 139.39 11.68 140.32 11.68M123.68 19C123.68 19.58 125.34 19.65 127.01 19.65L136.99 19.65C138.66 19.65 140.32 19.58 140.32 19ZM163.54 6.38C163.54 4.08 167.35 3.39 172 3.39C176.65 3.39 180.46 4.08 180.46 6.38ZM163.54 11.54C164.49 11.54 164.7 12.46 165.66 12.46C166.61 12.46 166.82 11.54 167.77 11.54C168.72 11.54 168.93 12.46 169.89 12.46C170.84 12.46 171.05 11.54 172 11.54C172.95 11.54 173.16 12.46 174.11 12.46C175.07 12.46 175.28 11.54 176.23 11.54C177.18 11.54 177.39 12.46 178.34 12.46C179.3 12.46 179.51 11.54 180.46 11.54M163.54 19C163.54 19.83 165.23 19.92 166.92 19.92L177.08 19.92C178.77 19.92 180.46 19.83 180.46 19ZM203.37 6.9C203.37 3.73 207.25 2.79 212 2.79C216.75 2.79 220.63 3.73 220.63 6.9ZM203.37 11.37C204.34 11.37 204.56 12.63 205.53 12.63C206.5 12.63 206.71 11.37 207.68 11.37C208.65 11.37 208.87 12.63 209.84 12.63C210.81 12.63 211.03 11.37 212 11.37C212.97 11.37 213.19 12.63 214.16 12.63C215.13 12.63 215.35 11.37 216.32 11.37C217.29 11.37 217.5 12.63 218.47 12.63C219.44 12.63 219.66 11.37 220.63 11.37M203.37 19C203.37 20.14 205.09 20.27 206.82 20.27L217.18 20.27C218.91 20.27 220.63 20.14 220.63 19ZM243.2 7.4C243.2 3.4 247.16 2.19 252 2.19C256.84 2.19 260.8 3.4 260.8 7.4ZM243.2 11.2C244.19 11.2 244.41 12.8 245.4 12.8C246.39 12.8 246.61 11.2 247.6 11.2C248.59 11.2 248.81 12.8 249.8 12.8C250.79 12.8 251.01 11.2 252 11.2C252.99 11.2 253.21 12.8 254.2 12.8C255.19 12.8 255.41 11.2 256.4 11.2C257.39 11.2 257.61 12.8 258.6 12.8C259.59 12.8 259.81 11.2 260.8 11.2M243.2 19C243.2 20.44 244.96 20.6 246.72 20.6L257.28 20.6C259.04 20.6 260.8 20.44 260.8 19ZM283.09 7.74C283.09 3.17 287.1 1.8 292 1.8C296.9 1.8 300.91 3.17 300.91 7.74ZM283.09 11.09C284.09 11.09 284.31 12.91 285.31 12.91C286.31 12.91 286.54 11.09 287.54 11.09C288.54 11.09 288.77 12.91 289.77 12.91C290.77 12.91 291 11.09 292 11.09C293 11.09 293.23 12.91 294.23 12.91C295.23 12.91 295.46 11.09 296.46 11.09C297.46 11.09 297.69 12.91 298.69 12.91C299.69 12.91 299.91 11.09 300.91 11.09M283.09 19C283.09 20.65 284.87 20.83 286.65 20.83L297.35 20.83C299.13 20.83 300.91 20.65 300.91 19ZM323 8C323 3 327.05 1.5 332 1.5C336.95 1.5 341 3 341 8ZM323 11C324.01 11 324.24 13 325.25 13C326.26 13 326.49 11 327.5 11C328.51 11 328.74 13 329.75 13C330.76 13 330.99 11 332 11C333.01 11 333.24 13 334.25 13C335.26 13 335.49 11 336.5 11C337.51 11 337.74 13 338.75 13C339.76 13 339.99 11 341 11M323 19C323 20.8 324.8 21 326.6 21L337.4 21C339.2 21 341 20.8 341 19ZM363 7.99C363 3 367.05 1.51 372 1.51C376.95 1.51 381 3 381 7.99ZM363 11C364.01 11 364.24 13 365.25 13C366.26 13 366.49 11 367.5 11C368.51 11 368.74 13 369.75 13C370.76 13 370.99 11 372 11C373.01 11 373.24 13 374.25 13C375.26 13 375.49 11 376.5 11C377.51 11 377.74 13 378.75 13C379.76 13 379.99 11 381 11M363 19C363 20.8 364.8 21 366.6 21L377.4 21C379.2 21 381 20.8 381 19ZM403.03 7.92C403.03 3.05 407.06 1.59 412 1.59C416.94 1.59 420.97 3.05 420.97 7.92ZM403.03 11.03C404.03 11.03 404.26 12.97 405.27 12.97C406.28 12.97 406.51 11.03 407.51 11.03C408.52 11.03 408.75 12.97 409.76 12.97C410.76 12.97 410.99 11.03 412 11.03C413.01 11.03 413.24 12.97 414.24 12.97C415.25 12.97 415.48 11.03 416.49 11.03C417.49 11.03 417.72 12.97 418.73 12.97C419.74 12.97 419.97 11.03 420.97 11.03M403.03 19C403.03 20.75 404.82 20.95 406.62 20.95L417.38 20.95C419.18 20.95 420.97 20.75 420.97 19ZM443.85 5.46C443.85 4.7 447.52 4.47 452 4.47C456.48 4.47 460.15 4.7 460.15 5.46ZM443.85 11.85C444.76 11.85 444.97 12.15 445.89 12.15C446.8 12.15 447.01 11.85 447.92 11.85C448.84 11.85 449.05 12.15 449.96 12.15C450.88 12.15 451.08 11.85 452 11.85C452.92 11.85 453.12 12.15 454.04 12.15C454.95 12.15 455.16 11.85 456.08 11.85C456.99 11.85 457.2 12.15 458.11 12.15C459.03 12.15 459.24 11.85 460.15 11.85M443.85 19C443.85 19.27 445.48 19.3 447.11 19.3L456.89 19.3C458.52 19.3 460.15 19.27 460.15 19ZM483.94 5.19C483.94 4.88 487.57 4.78 492 4.78C496.43 4.78 500.06 4.88 500.06 5.19ZM483.94 11.94C484.85 11.94 485.05 12.06 485.95 12.06C486.86 12.06 487.06 11.94 487.97 11.94C488.88 11.94 489.08 12.06 489.98 12.06C490.89 12.06 491.09 11.94 492 11.94C492.91 11.94 493.11 12.06 494.02 12.06C494.92 12.06 495.12 11.94 496.03 11.94C496.94 11.94 497.14 12.06 498.05 12.06C498.95 12.06 499.15 11.94 500.06 11.94M483.94 19C483.94 19.11 485.55 19.12 487.16 19.12L496.84 19.12C498.45 19.12 500.06 19.11 500.06 19ZM523.97 5.1C523.97 4.93 527.58 4.88 532 4.88C536.42 4.88 540.03 4.93 540.03 5.1ZM523.97 11.97C524.87 11.97 525.07 12.03 525.97 12.03C526.88 12.03 527.08 11.97 527.98 11.97C528.89 11.97 529.09 12.03 529.99 12.03C530.9 12.03 531.1 11.97 532 11.97C532.9 11.97 533.1 12.03 534.01 12.03C534.91 12.03 535.11 11.97 536.02 11.97C536.92 11.97 537.12 12.03 538.03 12.03C538.93 12.03 539.13 11.97 540.03 11.97M523.97 19C523.97 19.06 525.57 19.07 527.18 19.07L536.82 19.07C538.43 19.07 540.03 19.06 540.03 19ZM563.98 5.05C563.98 4.97 567.59 4.94 572 4.94C576.41 4.94 580.02 4.97 580.02 5.05ZM563.98 11.98C564.89 11.98 565.09 12.02 565.99 12.02C566.89 12.02 567.09 11.98 567.99 11.98C568.89 11.98 569.09 12.02 570 12.02C570.9 12.02 571.1 11.98 572 11.98C572.9 11.98 573.1 12.02 574 12.02C574.91 12.02 575.11 11.98 576.01 11.98C576.91 11.98 577.11 12.02 578.01 12.02C578.91 12.02 579.11 11.98 580.02 11.98M563.98 19C563.98 19.03 565.59 19.03 567.19 19.03L576.81 19.03C578.41 19.03 580.02 19.03 580.02 19ZM603.99 5.02C603.99 4.99 607.6 4.98 612 4.98C616.4 4.98 620.01 4.99 620.01 5.02ZM603.99 11.99C604.89 11.99 605.1 12.01 606 12.01C606.9 12.01 607.1 11.99 608 11.99C608.9 11.99 609.1 12.01 610 12.01C610.9 12.01 611.1 11.99 612 11.99C612.9 11.99 613.1 12.01 614 12.01C614.9 12.01 615.1 11.99 616 11.99C616.9 11.99 617.1 12.01 618 12.01C618.9 12.01 619.11 11.99 620.01 11.99M603.99 19C603.99 19.01 605.6 19.01 607.2 19.01L616.8 19.01C618.4 19.01 620.01 19.01 620.01 19Z" />
        </g>
        <path className="la-menu-playful__fx-seeds" strokeWidth={1.6} d="M8.4 6.6h.01M12 5.4h.01M15.6 6.6h.01" />
      </g>
    </svg>
  )
}

export default MenuPlayfulIcon
