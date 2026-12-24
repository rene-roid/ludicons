import type { SVGProps } from 'react'

export interface LettersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Letters put in order: A, B and C trade places around their triangle, then run back to where they belong and
// turn bold one after another: a, b, c.
const css = `
.la-letters .la-letters__a { transform-box: view-box; transform-origin: 12px 6px; }
.la-letters:hover .la-letters__a, .la-letters.la-on .la-letters__a { animation: la-letters-a 1s both; }
.la-letters .la-letters__b { transform-box: view-box; transform-origin: 6px 18px; }
.la-letters:hover .la-letters__b, .la-letters.la-on .la-letters__b { animation: la-letters-b 1s both; }
.la-letters .la-letters__c { transform-box: view-box; transform-origin: 18px 18px; }
.la-letters:hover .la-letters__c, .la-letters.la-on .la-letters__c { animation: la-letters-c 1s both; }
@keyframes la-letters-a {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  13% { transform: translate(6px, 4.5px) scale(.78); stroke-width: 2.3; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  27%, 33% { transform: translate(5.5px, 12px); stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  44% { transform: translate(6px, 4.5px) scale(.78); stroke-width: 2.3; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  56%, 54% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 82% { transform: none; stroke-width: 3.2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-letters-b {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  13% { transform: translate(-.5px, -8px) scale(.78); stroke-width: 2.3; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  27%, 33% { transform: translate(6px, -12px); stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  44% { transform: translate(-.5px, -8px) scale(.78); stroke-width: 2.3; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  56%, 62% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 82% { transform: none; stroke-width: 3.2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-letters-c {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  13% { transform: translate(-6px, 1px) scale(.78); stroke-width: 2.3; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  27%, 33% { transform: translate(-11.7px, 0px); stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  44% { transform: translate(-6px, 1px) scale(.78); stroke-width: 2.3; animation-timing-function: cubic-bezier(.2, .3, .3, 1); }
  56%, 70% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77%, 82% { transform: none; stroke-width: 3.2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-letters .la-letters__a, .la-letters .la-letters__b, .la-letters .la-letters__c { animation: none !important; } }
`

export function LettersIcon({ size = 24, animate, className, ...props }: LettersIconProps) {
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
      className={`la-letters${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letters__a">
        <path d="M15 8H9" />
        <path d="m8 10 3.453-7.648a.6.6 0 0 1 1.094 0L16 10" />
      </g>
      <path className="la-letters__b" d="M3 18h4a2 2 0 0 1 0 4H3.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H6a2 2 0 0 1 0 4" />
      <path className="la-letters__c" d="M21 15.354a4 4 0 1 0 0 5.292" />
    </svg>
  )
}

export default LettersIcon
