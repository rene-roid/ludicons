import type { SVGProps } from 'react'

export interface CodeXmlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jammed (code's snap, with the slash in the way): the brackets open their arms wide like jaws and snap in, but the
// slash is in the way: the left one hits its foot and the right one its head, shoving it 8 degrees toward upright about
// its middle (the brackets' travel follows the contact point, d = 6 - 4 tan(a) - 2 / cos(a)); the slash springs straight
// back to its slant and knocks them off, and they ease back to their places. Contact lasts under 80ms: a chevron held
// against a bar reads as a K.
const css = `
.la-code-xml .la-code-xml__left { transform-box: view-box; transform-origin: 2px 12px; }
.la-code-xml .la-code-xml__right { transform-box: view-box; transform-origin: 22px 12px; }
.la-code-xml .la-code-xml__slash { transform-box: view-box; transform-origin: 12px 12px; }
.la-code-xml:hover .la-code-xml__left, .la-code-xml.la-on .la-code-xml__left { animation: la-code-xml-left 1.1s both; }
.la-code-xml:hover .la-code-xml__right, .la-code-xml.la-on .la-code-xml__right { animation: la-code-xml-right 1.1s both; }
.la-code-xml:hover .la-code-xml__slash, .la-code-xml.la-on .la-code-xml__slash { animation: la-code-xml-jolt 1.1s both; }
@keyframes la-code-xml-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(1.16); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  29% { transform: translateX(2.65px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  32% { transform: translateX(3.34px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  36% { transform: translateX(2.65px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-code-xml-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(1.16); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  29% { transform: translateX(-2.65px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  32% { transform: translateX(-3.34px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  36% { transform: translateX(-2.65px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-code-xml-jolt {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  32% { transform: rotate(-8.35deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  36%, 100% { transform: none; }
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
