import { type SVGProps } from 'react'

export interface CodeXmlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tag is closed: the slash is drawn up out of the way and the brackets close in on the gap; then the slash is
// struck down between them and pushes them open again.
const css = `
.la-code-xml:hover .la-code-xml__right, .la-code-xml.la-on .la-code-xml__right { animation: la-code-xml-right 0.86s both; }
.la-code-xml:hover .la-code-xml__left, .la-code-xml.la-on .la-code-xml__left { animation: la-code-xml-left 0.86s both; }
.la-code-xml:hover .la-code-xml__slash, .la-code-xml.la-on .la-code-xml__slash { animation: la-code-xml-slash 0.86s both; }
@keyframes la-code-xml-right {
  0%, 4.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.88%, 41.86% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.7%, 100% { transform: none; }
}
@keyframes la-code-xml-left {
  0%, 4.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.88%, 41.86% { transform: translateX(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.7%, 100% { transform: none; }
}
@keyframes la-code-xml-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  25.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  25.81% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  44.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  79.07%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-code-xml .la-code-xml__right, .la-code-xml .la-code-xml__left, .la-code-xml .la-code-xml__slash { animation: none !important; } }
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
      <path className="la-code-xml__slash" pathLength={1} d="m14.5 4-5 16" />
    </svg>
  )
}

export default CodeXmlIcon
