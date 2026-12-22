import type { SVGProps } from 'react'

export interface CodeXmlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Squeezed upright (code's snap, with the slash in the way): the brackets open their arms wide like jaws and snap in
// at the slash; the left one catches the slash's foot and the right one its head, and they keep pushing, so the
// slanted slash is turned upright between them about its middle (the brackets' travel follows the contact point,
// d = 6 - 4 tan(a) - 2 / cos(a)); they hold the squeeze a beat, then let go: the slash springs back to its slant,
// pushing them off, and they ease back to their places.
const css = `
.la-code-xml .la-code-xml__left { transform-box: view-box; transform-origin: 2px 12px; }
.la-code-xml .la-code-xml__right { transform-box: view-box; transform-origin: 22px 12px; }
.la-code-xml .la-code-xml__slash { transform-box: view-box; transform-origin: 12px 12px; }
.la-code-xml:hover .la-code-xml__left, .la-code-xml.la-on .la-code-xml__left { animation: la-code-xml-left 1.1s both; }
.la-code-xml:hover .la-code-xml__right, .la-code-xml.la-on .la-code-xml__right { animation: la-code-xml-right 1.1s both; }
.la-code-xml:hover .la-code-xml__slash, .la-code-xml.la-on .la-code-xml__slash { animation: la-code-xml-upright 1.1s both; }
@keyframes la-code-xml-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(1.16); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  29% { transform: translateX(2.65px); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  37%, 46% { transform: translateX(4px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  55% { transform: translateX(2.65px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-code-xml-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(1.16); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  29% { transform: translateX(-2.65px); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  37%, 46% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  55% { transform: translateX(-2.65px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-code-xml-upright {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  37%, 46% { transform: rotate(-17.35deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-code-xml .la-code-xml__left, .la-code-xml .la-code-xml__right, .la-code-xml .la-code-xml__slash { animation: none !important; } }
`

export function CodeXmlIcon({ size = 24, animate, className, ...props }: CodeXmlIconProps) {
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
      className={`la-code-xml${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-code-xml__right" d="m18 16 4-4-4-4" />
      <path className="la-code-xml__left" d="m6 8-4 4 4 4" />
      <path className="la-code-xml__slash" d="m14.5 4-5 16" />
    </svg>
  )
}

export default CodeXmlIcon
