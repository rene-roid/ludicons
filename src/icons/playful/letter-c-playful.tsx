import { type SVGProps, useId } from 'react'

export interface LetterCPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// C is for chomp: its open side is a mouth. The C fills up from its edge, grows an eye and gobbles up three dots that come
// rolling in, jaws wide for each one and snapping shut on it; then it empties from the middle and is a C again.
const css = `
.la-letter-c-playful .la-letter-c-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-c-playful .la-letter-c-playful__fx-dot-a { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-c-playful .la-letter-c-playful__fx-dot-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-c-playful .la-letter-c-playful__fx-dot-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-letter-c-playful .la-letter-c-playful__fx-jaws { opacity: 0; }
.la-letter-c-playful .la-letter-c-playful__fx-jaws-up, .la-letter-c-playful .la-letter-c-playful__fx-jaws-down { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-c-playful:hover .la-letter-c-playful__fx-dot-a, .la-letter-c-playful.la-on .la-letter-c-playful__fx-dot-a { animation: la-letter-c-playful-dot-a 1.25s both; }
.la-letter-c-playful:hover .la-letter-c-playful__fx-dot-b, .la-letter-c-playful.la-on .la-letter-c-playful__fx-dot-b { animation: la-letter-c-playful-dot-b 1.25s both; }
.la-letter-c-playful:hover .la-letter-c-playful__fx-dot-c, .la-letter-c-playful.la-on .la-letter-c-playful__fx-dot-c { animation: la-letter-c-playful-dot-c 1.25s both; }
.la-letter-c-playful:hover .la-letter-c-playful__head, .la-letter-c-playful.la-on .la-letter-c-playful__head { animation: la-letter-c-playful-gulp 1.25s both; }
.la-letter-c-playful:hover .la-letter-c-playful__fx-jaws, .la-letter-c-playful.la-on .la-letter-c-playful__fx-jaws { animation: la-letter-c-playful-jaws 1.25s steps(1, end) both; }
.la-letter-c-playful:hover .la-letter-c-playful__fx-jaws-up, .la-letter-c-playful.la-on .la-letter-c-playful__fx-jaws-up { animation: la-letter-c-playful-up 1.25s both; }
.la-letter-c-playful:hover .la-letter-c-playful__fx-jaws-down, .la-letter-c-playful.la-on .la-letter-c-playful__fx-jaws-down { animation: la-letter-c-playful-down 1.25s both; }
.la-letter-c-playful:hover .la-letter-c-playful__hole, .la-letter-c-playful.la-on .la-letter-c-playful__hole { animation: la-letter-c-playful-hole 1.25s both; }
@keyframes la-letter-c-playful-dot-a {
  0% { opacity: 0; transform: translate(23px, 12px); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: translate(23px, 12px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5.6% { opacity: 1; transform: translate(22px, 12px) scale(1); animation-timing-function: linear; }
  16% { opacity: 1; transform: translate(15px, 12px) scale(1); animation-timing-function: steps(1, end); }
  16.08%, 100% { opacity: 0; transform: translate(15px, 12px) scale(1); }
}
@keyframes la-letter-c-playful-dot-b {
  0% { opacity: 0; transform: translate(23px, 12px); animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; transform: translate(23px, 12px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2% { opacity: 1; transform: translate(22px, 12px) scale(1); animation-timing-function: linear; }
  36.8% { opacity: 1; transform: translate(15px, 12px) scale(1); animation-timing-function: steps(1, end); }
  36.88%, 100% { opacity: 0; transform: translate(15px, 12px) scale(1); }
}
@keyframes la-letter-c-playful-dot-c {
  0% { opacity: 0; transform: translate(23px, 12px); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translate(23px, 12px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; transform: translate(22px, 12px) scale(1); animation-timing-function: linear; }
  57.6% { opacity: 1; transform: translate(15px, 12px) scale(1); animation-timing-function: steps(1, end); }
  57.68%, 100% { opacity: 0; transform: translate(15px, 12px) scale(1); }
}
@keyframes la-letter-c-playful-gulp {
  0% { transform: none; animation-timing-function: linear; }
  13.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.6% { transform: none; }
  34.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.4% { transform: none; }
  55.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2%, 100% { transform: none; }
}
@keyframes la-letter-c-playful-jaws {
  0% { opacity: 1; }
  96.08%, 100% { opacity: 0; }
}
@keyframes la-letter-c-playful-up {
  0%, 11.2% { transform: rotate(-41.41deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.8%, 20.8% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2%, 32% { transform: rotate(-41.41deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.6%, 41.6% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 52.8% { transform: rotate(-41.41deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.4%, 62.4% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.8%, 100% { transform: rotate(-41.41deg); }
}
@keyframes la-letter-c-playful-down {
  0%, 11.2% { transform: rotate(41.41deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.8%, 20.8% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2%, 32% { transform: rotate(41.41deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.6%, 41.6% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 52.8% { transform: rotate(41.41deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.4%, 62.4% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.8%, 100% { transform: rotate(41.41deg); }
}
@keyframes la-letter-c-playful-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  8.8%, 76.8% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-c-playful .la-letter-c-playful__hole, .la-letter-c-playful .la-letter-c-playful__fx-dot-a, .la-letter-c-playful .la-letter-c-playful__fx-dot-b, .la-letter-c-playful .la-letter-c-playful__fx-dot-c, .la-letter-c-playful .la-letter-c-playful__head, .la-letter-c-playful .la-letter-c-playful__fx-jaws, .la-letter-c-playful .la-letter-c-playful__fx-jaws-up, .la-letter-c-playful .la-letter-c-playful__fx-jaws-down { animation: none !important; } }
`

export function LetterCPlayfulIcon({ size = 24, animate, className, ...props }: LetterCPlayfulIconProps) {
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
      className={`la-letter-c-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-c-playful-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <circle cx="12.4" cy="7.4" r="1.4" fill="#000" stroke="none" />
          <circle className="la-letter-c-playful__hole" cx="12" cy="12" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M19 6.708a8 8 0 1 0 0 10.584" />
      <g className="la-letter-c-playful__head">
        <g transform="translate(1 0)" mask={`url(#la-letter-c-playful-eye-${uid})`}>
          <g className="la-letter-c-playful__fx-jaws" fill="currentColor">
            <path className="la-letter-c-playful__fx-jaws-up" d="M12 12h8a8 8 0 0 0-16 0z" />
            <path className="la-letter-c-playful__fx-jaws-down" d="M12 12h8a8 8 0 0 1-16 0z" />
          </g>
        </g>
      </g>
      <circle className="la-letter-c-playful__fx-dot-a" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-letter-c-playful__fx-dot-b" r="1.7" fill="currentColor" stroke="none" />
      <circle className="la-letter-c-playful__fx-dot-c" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default LetterCPlayfulIcon
