import { useId, type SVGProps } from 'react'

export interface AzerbaijaniManatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Minted: a solid coin comes up from the middle and swallows the sign, the manat is engraved into its face, arch first
// and then the stem, a gleam runs across the coin and it twinkles, and the metal opens up from the middle to leave the sign.
const css = `
.la-azerbaijani-manat .la-azerbaijani-manat__fx-coin { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-azerbaijani-manat .la-azerbaijani-manat__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-azerbaijani-manat .la-azerbaijani-manat__fx-arch, .la-azerbaijani-manat .la-azerbaijani-manat__fx-stem, .la-azerbaijani-manat .la-azerbaijani-manat__fx-gleam { opacity: 0; }
.la-azerbaijani-manat .la-azerbaijani-manat__fx-twinkle { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-coin, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-coin { animation: la-azerbaijani-manat-coin 1.3s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__hole, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__hole { animation: la-azerbaijani-manat-hole 1.3s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__sign, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__sign { animation: la-azerbaijani-manat-sign 1.3s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-arch, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-arch { animation: la-azerbaijani-manat-arch 1.3s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-stem, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-stem { animation: la-azerbaijani-manat-stem 1.3s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-gleam, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-gleam { animation: la-azerbaijani-manat-gleam 1.3s both; }
.la-azerbaijani-manat:hover .la-azerbaijani-manat__fx-twinkle, .la-azerbaijani-manat.la-on .la-azerbaijani-manat__fx-twinkle { animation: la-azerbaijani-manat-twinkle 1.3s both; }
@keyframes la-azerbaijani-manat-coin {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-azerbaijani-manat-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  81% { transform: scale(.3); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  93% { transform: scale(1); animation-timing-function: steps(1, end); }
  93.1% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-azerbaijani-manat-sign {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  81% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-azerbaijani-manat-arch {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-azerbaijani-manat-stem {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-azerbaijani-manat-gleam {
  0% { opacity: 1; transform: translate(-22px, 0); animation-timing-function: linear; }
  52% { opacity: 1; transform: translate(-22px, 0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  73% { opacity: 1; transform: translate(22px, 0); }
  100% { opacity: 1; transform: translate(22px, 0); }
}
@keyframes la-azerbaijani-manat-twinkle {
  0% { opacity: 0; transform: scale(.3) rotate(-45deg); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scale(.3) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { opacity: 1; transform: none; animation-timing-function: linear; }
  75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 0; transform: scale(.3) rotate(45deg); }
  100% { opacity: 0; transform: scale(.3) rotate(45deg); }
}
@media (prefers-reduced-motion: reduce) { .la-azerbaijani-manat .la-azerbaijani-manat__fx-coin, .la-azerbaijani-manat .la-azerbaijani-manat__hole, .la-azerbaijani-manat .la-azerbaijani-manat__sign, .la-azerbaijani-manat .la-azerbaijani-manat__fx-arch, .la-azerbaijani-manat .la-azerbaijani-manat__fx-stem, .la-azerbaijani-manat .la-azerbaijani-manat__fx-gleam, .la-azerbaijani-manat .la-azerbaijani-manat__fx-twinkle { animation: none !important; } }
`

export function AzerbaijaniManatIcon({ size = 24, animate, className, ...props }: AzerbaijaniManatIconProps) {
  const id = `la-azerbaijani-manat-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-azerbaijani-manat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-metal`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g transform="translate(12 12) scale(.74) translate(-12 -12)" strokeWidth={2.5}>
              <path className="la-azerbaijani-manat__fx-arch" pathLength={1} d="M18 20v-8a6 6 0 0 0-12 0v8" />
              <path className="la-azerbaijani-manat__fx-stem" pathLength={1} d="M12 4v16" />
            </g>
            <path className="la-azerbaijani-manat__fx-gleam" strokeLinecap="butt" strokeWidth={2.4} d="M5 25 19 -1" />
            <circle className="la-azerbaijani-manat__hole" cx="12" cy="12" r="11.5" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <g className="la-azerbaijani-manat__sign">
        <path d="M12 4v16" />
        <path d="M18 20v-8a6 6 0 0 0-12 0v8" />
      </g>
      <g mask={`url(#${id}-metal)`}>
        <circle className="la-azerbaijani-manat__fx-coin" cx="12" cy="12" r="11" fill="currentColor" stroke="none" />
      </g>
      <path className="la-azerbaijani-manat__fx-twinkle" fill="currentColor" stroke="none" d="M21.4.2Q21.65 2.25 23.8 2.5 21.65 2.75 21.4 4.8 21.15 2.75 19 2.5 21.15 2.25 21.4.2Z" />
    </svg>
  )
}

export default AzerbaijaniManatIcon
