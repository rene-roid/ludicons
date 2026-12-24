import type { SVGProps } from 'react'

export interface LettersPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A is for apple, B is for bell, C is for cat: one after another the letters pop into the thing they stand for,
// all three sit there like a page of a first reading book, and the letters pop back in order.
const css = `
.la-letters-playful .la-letters-playful__a { transform-box: view-box; transform-origin: 12px 6px; }
.la-letters-playful .la-letters-playful__b { transform-box: view-box; transform-origin: 6px 18px; }
.la-letters-playful .la-letters-playful__c { transform-box: view-box; transform-origin: 18px 18px; }
.la-letters-playful .la-letters-playful__fx-apple { opacity: 0; transform-box: view-box; transform-origin: 12px 6px; }
.la-letters-playful .la-letters-playful__fx-bell { opacity: 0; transform-box: view-box; transform-origin: 6px 18px; }
.la-letters-playful .la-letters-playful__fx-cat { opacity: 0; transform-box: view-box; transform-origin: 18px 18px; }
.la-letters-playful:hover .la-letters-playful__a, .la-letters-playful.la-on .la-letters-playful__a { animation: la-letters-playful-a 1.2s both; }
.la-letters-playful:hover .la-letters-playful__b, .la-letters-playful.la-on .la-letters-playful__b { animation: la-letters-playful-b 1.2s both; }
.la-letters-playful:hover .la-letters-playful__c, .la-letters-playful.la-on .la-letters-playful__c { animation: la-letters-playful-c 1.2s both; }
.la-letters-playful:hover .la-letters-playful__fx-apple, .la-letters-playful.la-on .la-letters-playful__fx-apple { animation: la-letters-playful-apple 1.2s both; }
.la-letters-playful:hover .la-letters-playful__fx-bell, .la-letters-playful.la-on .la-letters-playful__fx-bell { animation: la-letters-playful-bell 1.2s both; }
.la-letters-playful:hover .la-letters-playful__fx-cat, .la-letters-playful.la-on .la-letters-playful__fx-cat { animation: la-letters-playful-cat 1.2s both; }
@keyframes la-letters-playful-a {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  5.08% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-letters-playful-b {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  14.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.17% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  19.25% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  77.5% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-letters-playful-c {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  28.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  33.42% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  85.83% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-letters-playful-apple {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  64.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.17% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  69.25% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.5); }
}
@keyframes la-letters-playful-bell {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  72.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  77.58% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.5); }
}
@keyframes la-letters-playful-cat {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.83% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  85.92% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-letters-playful .la-letters-playful__a, .la-letters-playful .la-letters-playful__b, .la-letters-playful .la-letters-playful__c, .la-letters-playful .la-letters-playful__fx-apple, .la-letters-playful .la-letters-playful__fx-bell, .la-letters-playful .la-letters-playful__fx-cat { animation: none !important; } }
`

export function LettersPlayfulIcon({ size = 24, animate, className, ...props }: LettersPlayfulIconProps) {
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
      className={`la-letters-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letters-playful__a">
        <path d="M15 8H9" />
        <path d="m8 10 3.453-7.648a.6.6 0 0 1 1.094 0L16 10" />
      </g>
      <path className="la-letters-playful__c" d="M21 15.354a4 4 0 1 0 0 5.292" />
      <path className="la-letters-playful__b" d="M3 18h4a2 2 0 0 1 0 4H3.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H6a2 2 0 0 1 0 4" />
      <g className="la-letters-playful__fx-apple">
        <path className="la-letters-playful__fx-apple-body" fill="currentColor" strokeWidth={1} d="M12 4.6c1-1 3.9-.9 3.9 2.1 0 2.4-1.7 3.8-2.7 3.8-.6 0-.8-.4-1.2-.4s-.6.4-1.2.4c-1 0-2.7-1.4-2.7-3.8 0-3 2.9-3.1 3.9-2.1z" />
        <path className="la-letters-playful__fx-apple-stem" strokeWidth={1.5} d="M12 4c0-1.3.7-2.3 2-2.7" />
      </g>
      <path className="la-letters-playful__fx-bell" fill="currentColor" stroke="none" d="M6 13c-2.4 0-3.7 1.7-3.7 3.9 0 1.8-.5 2.5-1.2 3.2-.4.4-.1 1 .4 1h9c.5 0 .8-.6.4-1-.7-.7-1.2-1.4-1.2-3.2C9.7 14.7 8.4 13 6 13zM4.3 21.9h3.4a1.7 1.6 0 0 1-3.4 0z" />
      <path className="la-letters-playful__fx-cat" fillRule="evenodd" fill="currentColor" stroke="none" d="M13.3 13.7q0-.9.8-.5l2.5 1.3h2.8l2.5-1.3q.8-.4.8.5v5c0 2.6-2 4-4.7 4s-4.7-1.4-4.7-4zM15.1 17.5a.9.9 0 0 0 1.8 0 .9.9 0 0 0-1.8 0zM19.1 17.5a.9.9 0 0 0 1.8 0 .9.9 0 0 0-1.8 0zM17.1 19.6h1.8l-.9 1.2z" />
    </svg>
  )
}

export default LettersPlayfulIcon
