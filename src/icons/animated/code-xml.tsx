import type { SVGProps } from 'react'

export interface CodeXmlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slammed in: the slash is drawn up out of its slot along its own slant, 2.4 units (tipping it upright read as a pipe,
// "<|>"), hangs a beat, then is slammed back down into place, driving in half a unit past it; the blow makes both
// brackets jump, the right one a beat after the left, and they drop back to rest.
const css = `
.la-code-xml:hover .la-code-xml__slash, .la-code-xml.la-on .la-code-xml__slash { animation: la-code-xml-slam .95s both; }
.la-code-xml:hover .la-code-xml__left, .la-code-xml.la-on .la-code-xml__left { animation: la-code-xml-jump .95s both; }
.la-code-xml:hover .la-code-xml__right, .la-code-xml.la-on .la-code-xml__right { animation: la-code-xml-jump .95s .04s both; }
@keyframes la-code-xml-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 38% { transform: translate(.72px, -2.29px); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  46% { transform: translate(-.18px, .57px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-code-xml-jump {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .4, 1); }
  60%, 63% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  77%, 100% { transform: none; }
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
