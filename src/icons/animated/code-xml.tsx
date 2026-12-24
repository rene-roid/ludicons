import type { SVGProps } from 'react'

export interface CodeXmlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One tag after another is typed, <b>, <p>, <a>, the brackets jumping apart at every keystroke, and the last key is
// the slash, struck back down between them: tag closed.
const css = `
.la-code-xml .la-code-xml__fx-b, .la-code-xml .la-code-xml__fx-p, .la-code-xml .la-code-xml__fx-a, .la-code-xml .la-code-xml__slash { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-code-xml .la-code-xml__fx-b { opacity: 0; }
.la-code-xml .la-code-xml__fx-p { opacity: 0; }
.la-code-xml .la-code-xml__fx-a { opacity: 0; }
.la-code-xml:hover .la-code-xml__left, .la-code-xml.la-on .la-code-xml__left { animation: la-code-xml-press-left 1.14s both; }
.la-code-xml:hover .la-code-xml__right, .la-code-xml.la-on .la-code-xml__right { animation: la-code-xml-press-right 1.14s both; }
.la-code-xml:hover .la-code-xml__fx-b, .la-code-xml.la-on .la-code-xml__fx-b { animation: la-code-xml-type-b 1.14s both; }
.la-code-xml:hover .la-code-xml__fx-p, .la-code-xml.la-on .la-code-xml__fx-p { animation: la-code-xml-type-p 1.14s both; }
.la-code-xml:hover .la-code-xml__fx-a, .la-code-xml.la-on .la-code-xml__fx-a { animation: la-code-xml-type-a 1.14s both; }
.la-code-xml:hover .la-code-xml__slash, .la-code-xml.la-on .la-code-xml__slash { animation: la-code-xml-close 1.14s both; }
@keyframes la-code-xml-press-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.89% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.3% { transform: none; animation-timing-function: linear; }
  25.44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.7% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11% { transform: none; animation-timing-function: linear; }
  48.25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.51% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.91% { transform: none; animation-timing-function: linear; }
  71.05% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.32% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.47%, 100% { transform: none; }
}
@keyframes la-code-xml-press-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.89% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.3% { transform: none; animation-timing-function: linear; }
  25.44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.7% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11% { transform: none; animation-timing-function: linear; }
  48.25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.51% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.91% { transform: none; animation-timing-function: linear; }
  71.05% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.32% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.47%, 100% { transform: none; }
}
@keyframes la-code-xml-type-b {
  0% { opacity: 0; transform: scale(0.7); animation-timing-function: steps(1, end); }
  7.89% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.54% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  30.7%, 100% { opacity: 0; transform: none; }
}
@keyframes la-code-xml-type-p {
  0% { opacity: 0; transform: scale(0.7); animation-timing-function: steps(1, end); }
  30.7% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  53.51%, 100% { opacity: 0; transform: none; }
}
@keyframes la-code-xml-type-a {
  0% { opacity: 0; transform: scale(0.7); animation-timing-function: steps(1, end); }
  53.51% { opacity: 1; transform: scale(0.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.16% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.81%, 100% { opacity: 0; transform: none; }
}
@keyframes la-code-xml-close {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.89% { opacity: 1; transform: translate(0.44px, -1.4px); animation-timing-function: steps(1, end); }
  7.98% { opacity: 0; transform: translate(0.44px, -1.4px); animation-timing-function: steps(1, end); }
  72.81% { opacity: 1; transform: translate(0.81px, -2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.82% { opacity: 1; transform: translate(-0.19px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.23%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-code-xml .la-code-xml__left, .la-code-xml .la-code-xml__right, .la-code-xml .la-code-xml__fx-b, .la-code-xml .la-code-xml__fx-p, .la-code-xml .la-code-xml__fx-a, .la-code-xml .la-code-xml__slash { animation: none !important; } }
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
      <path className="la-code-xml__fx-b" d="M9.2 6.5v9.7M9.2 13.4a2.8 2.8 0 1 1 5.6 0 2.8 2.8 0 1 1-5.6 0" />
      <path className="la-code-xml__fx-p" d="M9.2 9v9.7M9.2 11.8a2.8 2.8 0 1 1 5.6 0 2.8 2.8 0 1 1-5.6 0" />
      <path className="la-code-xml__fx-a" d="M14.8 9.4v6.4M9.2 12.6a2.8 2.8 0 1 1 5.6 0 2.8 2.8 0 1 1-5.6 0" />
    </svg>
  )
}

export default CodeXmlIcon
