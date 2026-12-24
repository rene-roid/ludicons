import { type SVGProps, useId } from 'react'

export interface LetterAPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A is for apple: the A pops into a big ripe apple, chomp on the right, chomp on the left, one more each and only
// the core with its pip is left, and that is an A again.
const css = `
.la-letter-a-playful .la-letter-a-playful__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-a-playful .la-letter-a-playful__fx-apple { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-a-playful .la-letter-a-playful__fx-apple { opacity: 0; }
.la-letter-a-playful .la-letter-a-playful__fx-bite-a { opacity: 0; }
.la-letter-a-playful .la-letter-a-playful__fx-bite-b { opacity: 0; }
.la-letter-a-playful .la-letter-a-playful__fx-bite-c { opacity: 0; }
.la-letter-a-playful .la-letter-a-playful__fx-bite-d { opacity: 0; }
.la-letter-a-playful:hover .la-letter-a-playful__letter, .la-letter-a-playful.la-on .la-letter-a-playful__letter { animation: la-letter-a-playful-letter 1.25s both; }
.la-letter-a-playful:hover .la-letter-a-playful__fx-apple, .la-letter-a-playful.la-on .la-letter-a-playful__fx-apple { animation: la-letter-a-playful-thing 1.25s both; }
.la-letter-a-playful:hover .la-letter-a-playful__fx-bite-a, .la-letter-a-playful.la-on .la-letter-a-playful__fx-bite-a { animation: la-letter-a-playful-bite-a 1.25s both; }
.la-letter-a-playful:hover .la-letter-a-playful__fx-bite-b, .la-letter-a-playful.la-on .la-letter-a-playful__fx-bite-b { animation: la-letter-a-playful-bite-b 1.25s both; }
.la-letter-a-playful:hover .la-letter-a-playful__fx-bite-c, .la-letter-a-playful.la-on .la-letter-a-playful__fx-bite-c { animation: la-letter-a-playful-bite-c 1.25s both; }
.la-letter-a-playful:hover .la-letter-a-playful__fx-bite-d, .la-letter-a-playful.la-on .la-letter-a-playful__fx-bite-d { animation: la-letter-a-playful-bite-d 1.25s both; }
.la-letter-a-playful:hover .la-letter-a-playful__jolt, .la-letter-a-playful.la-on .la-letter-a-playful__jolt { animation: la-letter-a-playful-jolt 1.25s both; }
@keyframes la-letter-a-playful-letter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  4.8% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.88% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.2%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-a-playful-thing {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-letter-a-playful-bite-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-letter-a-playful-bite-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.8% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-letter-a-playful-bite-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-letter-a-playful-bite-d {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-letter-a-playful-jolt {
  0% { transform: none; animation-timing-function: linear; }
  21.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.8% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { transform: none; }
  32.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.2% { transform: none; }
  44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.2% { transform: translate(-1.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.4% { transform: none; }
  55.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.4% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-a-playful .la-letter-a-playful__letter, .la-letter-a-playful .la-letter-a-playful__fx-apple, .la-letter-a-playful .la-letter-a-playful__fx-bite-a, .la-letter-a-playful .la-letter-a-playful__fx-bite-b, .la-letter-a-playful .la-letter-a-playful__fx-bite-c, .la-letter-a-playful .la-letter-a-playful__fx-bite-d, .la-letter-a-playful .la-letter-a-playful__jolt { animation: none !important; } }
`

export function LetterAPlayfulIcon({ size = 24, animate, className, ...props }: LetterAPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-letter-a-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-a-playful-bites-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <path className="la-letter-a-playful__fx-bite-a" d="M24 7h-4a2.6 2.6 0 0 0-3 3.6 2.6 2.6 0 0 0 1 4.6H24z" />
            <path className="la-letter-a-playful__fx-bite-b" d="M0 8h4a2.6 2.6 0 0 1 3 3.6 2.6 2.6 0 0 1-1 4.6H0z" />
            <path className="la-letter-a-playful__fx-bite-c" d="M24 7h-6.5a2.7 2.7 0 0 0-2.7 4 2.6 2.6 0 0 0-.2 4 2.4 2.4 0 0 0 2.4 2.6h6z" />
            <path className="la-letter-a-playful__fx-bite-d" d="M0 7h6.5a2.7 2.7 0 0 1 2.7 4 2.6 2.6 0 0 1 .2 4 2.4 2.4 0 0 1-2.4 2.6H0z" />
            <path className="la-letter-a-playful__fx-bite-d" d="M12 11.2c1.3 1.6 1.2 3.2 0 3.2s-1.3-1.6 0-3.2z" />
          </g>
        </mask>
      </defs>
      <g className="la-letter-a-playful__letter">
        <path d="M17.117 14H6.883" />
        <path d="m4 20 7.55-15.712a.5.5 0 0 1 .9 0L20 20" />
      </g>
      <g className="la-letter-a-playful__fx-apple">
        <g className="la-letter-a-playful__jolt">
          <path className="la-letter-a-playful__fx-apple-bit" d="M12 6.4c0-2.3 1-3.7 3-4.2" />
          <g mask={`url(#la-letter-a-playful-bites-${uid})`}>
            <path className="la-letter-a-playful__fx-apple-bit" fill="currentColor" stroke="none" d="M12 7.4C14.4 5 21 5.2 21 12c0 5.6-3.8 10-6.6 10-1.1 0-1.6-.6-2.4-.6s-1.3.6-2.4.6C6.8 22 3 17.6 3 12c0-6.8 6.6-7 9-4.6z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterAPlayfulIcon
