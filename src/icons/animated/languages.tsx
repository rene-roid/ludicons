import type { SVGProps } from 'react'

export interface LanguagesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The translator flicks through the languages, each side answering the other: the Chinese character turns Korean, the
// A turns Cyrillic, then Japanese, then Greek, and round again to the two it started with.
const css = `
.la-languages .la-languages__han, .la-languages .la-languages__fx-ga, .la-languages .la-languages__fx-no { transform-box: view-box; transform-origin: 8px 8px; }
.la-languages .la-languages__latin, .la-languages .la-languages__fx-zhe, .la-languages .la-languages__fx-omega { transform-box: view-box; transform-origin: 17px 17px; }
.la-languages .la-languages__fx-ga, .la-languages .la-languages__fx-no, .la-languages .la-languages__fx-zhe, .la-languages .la-languages__fx-omega { opacity: 0; }
.la-languages:hover .la-languages__han, .la-languages.la-on .la-languages__han { animation: la-languages-han 1.24s both; }
.la-languages:hover .la-languages__latin, .la-languages.la-on .la-languages__latin { animation: la-languages-latin 1.24s both; }
.la-languages:hover .la-languages__fx-ga, .la-languages.la-on .la-languages__fx-ga { animation: la-languages-ga 1.24s both; }
.la-languages:hover .la-languages__fx-no, .la-languages.la-on .la-languages__fx-no { animation: la-languages-no 1.24s both; }
.la-languages:hover .la-languages__fx-zhe, .la-languages.la-on .la-languages__fx-zhe { animation: la-languages-zhe 1.24s both; }
.la-languages:hover .la-languages__fx-omega, .la-languages.la-on .la-languages__fx-omega { animation: la-languages-omega 1.24s both; }
@keyframes la-languages-han {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  6.45% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.13% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.61% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-languages-latin {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  20.97% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80.65% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.13% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-languages-ga {
  0% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  6.45% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.13% { opacity: 1; transform: none; animation-timing-function: linear; }
  36.29% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  36.37% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.72); }
}
@keyframes la-languages-zhe {
  0% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  20.97% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.65% { opacity: 1; transform: none; animation-timing-function: linear; }
  50.81% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.89% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.72); }
}
@keyframes la-languages-no {
  0% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  36.29% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.97% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.13% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.21% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.72); }
}
@keyframes la-languages-omega {
  0% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  50.81% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.48% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.65% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80.73% { opacity: 0; transform: scale(.72); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.72); }
}
@media (prefers-reduced-motion: reduce) { .la-languages .la-languages__han, .la-languages .la-languages__latin, .la-languages .la-languages__fx-ga, .la-languages .la-languages__fx-no, .la-languages .la-languages__fx-zhe, .la-languages .la-languages__fx-omega { animation: none !important; } }
`

export function LanguagesIcon({ size = 24, animate, className, ...props }: LanguagesIconProps) {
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
      className={`la-languages${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-languages__han">
        <path d="m5 8 6 6" />
        <path d="m4 14 6-6 2-3" />
        <path d="M2 5h12" />
        <path d="M7 2h1" />
      </g>
      <g className="la-languages__latin">
        <path d="m22 22-5-10-5 10" />
        <path d="M14 18h6" />
      </g>
      <path className="la-languages__fx-ga" d="M2 3.6h5.4c0 4-1.8 7-5 8.8M10.6 2v11M10.6 7.2h3" />
      <path className="la-languages__fx-no" d="M8.2 3.2C8 7.6 6.4 12 4.4 12 3 12 2.2 10.4 2.2 8.6 2.2 5.4 4.9 3 8.2 3s5.6 2.2 5.6 5.2-2 4.8-4.6 5.2" />
      <path className="la-languages__fx-zhe" d="M17 12v10M12.8 12q.8 5 4.2 5t4.2-5M12.8 22q.8-5 4.2-5t4.2 5" />
      <path className="la-languages__fx-omega" d="M12.4 22h2.7v-1.4a4.6 4.6 0 1 1 3.8 0V22h2.7" />
    </svg>
  )
}

export default LanguagesIcon
