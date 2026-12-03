import { useId, type SVGProps } from 'react'

export interface BanknoteXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment declined: the bills fan out like banknote and the X twists off; as the fan snaps shut the X is
// stamped back on from above with a twist and the stack jolts under it.
const css = `
.la-banknote-x { overflow: visible; }
.la-banknote-x__fx-bill-1, .la-banknote-x__fx-bill-2 { opacity: 0; transform-box: view-box; transform-origin: 3px 17px; }
.la-banknote-x__bill { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-x:hover .la-banknote-x__fx-bill-1, .la-banknote-x.la-on .la-banknote-x__fx-bill-1 { animation: la-banknote-x-fan-1 1.1s both; }
.la-banknote-x:hover .la-banknote-x__fx-bill-2, .la-banknote-x.la-on .la-banknote-x__fx-bill-2 { animation: la-banknote-x-fan-2 1.1s both; }
.la-banknote-x:hover .la-banknote-x__bill, .la-banknote-x.la-on .la-banknote-x__bill { animation: la-banknote-x-thwack 1.1s both; }
@keyframes la-banknote-x-fan-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: translateX(.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  35% { opacity: 1; transform: translateX(.5px) rotate(-7.5deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(.6px) rotate(-8.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-x-fan-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: translateX(1.1px) rotate(-14.5deg); animation-timing-function: ease-in-out; }
  38% { opacity: 1; transform: translateX(.9px) rotate(-12.2deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(1px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-x-thwack {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translateY(.5px) scale(1.01, .96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 46% { transform: none; animation-timing-function: ease-in; }
  53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(.4px) scale(1.03, .9) rotate(-1.5deg); animation-timing-function: ease-in-out; }
  66% { transform: scale(.99, 1.03) rotate(.8deg); animation-timing-function: ease-in-out; }
  76% { transform: scale(1.01, .99); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
.la-banknote-x__x { transform-box: fill-box; transform-origin: center; }
.la-banknote-x:hover .la-banknote-x__x, .la-banknote-x.la-on .la-banknote-x__x { animation: la-banknote-x-stamp 1.1s both; }
@keyframes la-banknote-x-stamp {
  0%, 14% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { transform: scale(0) rotate(-120deg); opacity: 1; animation-timing-function: steps(1, end); }
  25%, 47% { transform: scale(1.8) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  49% { opacity: 1; }
  55% { transform: scale(.82); animation-timing-function: ease-out; }
  65% { transform: scale(1.12) rotate(5deg); animation-timing-function: ease-in-out; }
  76% { transform: scale(.96) rotate(-1deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-x .la-banknote-x__bill, .la-banknote-x .la-banknote-x__fx-bill-1, .la-banknote-x .la-banknote-x__fx-bill-2, .la-banknote-x .la-banknote-x__x { animation: none !important; } }
`

export function BanknoteXIcon({ size = 24, animate, className, ...props }: BanknoteXIconProps) {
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
      className={`la-banknote-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-stack`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <rect x="1" y="5" width="22" height="14" rx="3" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-stack)`}>
        <rect className="la-banknote-x__fx-bill-2" width="20" height="12" x="2" y="6" rx="2" />
        <rect className="la-banknote-x__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
      </g>
      <g className="la-banknote-x__bill">
        <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
        <g className="la-banknote-x__x">
          <path d="m17 17 5 5" />
          <path d="m22 17-5 5" />
        </g>
      </g>
    </svg>
  )
}

export default BanknoteXIcon
