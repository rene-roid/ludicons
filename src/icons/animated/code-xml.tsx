import type { SVGProps } from 'react'

export interface CodeXmlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slammed in: the slash is cocked up out of its slot, lifted 2 units and tipped 10 degrees toward upright, hangs a
// beat, then is slammed back down into place like a struck key, digging in half a unit; the blow makes both brackets
// jump, the right one a beat after the left, and they drop back to rest.
const css = `
.la-code-xml .la-code-xml__slash { transform-box: view-box; transform-origin: 12px 12px; }
.la-code-xml:hover .la-code-xml__slash, .la-code-xml.la-on .la-code-xml__slash { animation: la-code-xml-slam 1s both; }
.la-code-xml:hover .la-code-xml__left, .la-code-xml.la-on .la-code-xml__left { animation: la-code-xml-jump 1s both; }
.la-code-xml:hover .la-code-xml__right, .la-code-xml.la-on .la-code-xml__right { animation: la-code-xml-jump 1s .04s both; }
@keyframes la-code-xml-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 34% { transform: translateY(-2.2px) rotate(-10deg); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  41% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-code-xml-jump {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .4, 1); }
  52% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  64%, 100% { transform: none; }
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
