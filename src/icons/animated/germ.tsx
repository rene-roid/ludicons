import { type SVGProps, useId } from 'react'

export interface GermIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Up to no good: ink floods the germ from its nucleus, two mean eyes open in it and it grins, shaking with laughter
// while all its hairs wriggle; then it clears and plays innocent.
const css = `
.la-germ__fx-ink { opacity: 0; }
.la-germ__flood { transform: scale(0); transform-box: view-box; transform-origin: 15px 9px; }
.la-germ__eyes { transform-box: view-box; transform-origin: 15px 7.4px; }
.la-germ__grin { transform-box: view-box; transform-origin: 15px 12px; }
.la-germ__hair-even, .la-germ__hair-odd { transform-box: view-box; transform-origin: 12px 12px; }
.la-germ__spike-a { transform-origin: 11.925px 3.848px; }
.la-germ__spike-b { transform-origin: 15px 18.528px; }
.la-germ__spike-c { transform-origin: 18px 3.804px; }
.la-germ__spike-d { transform-origin: 4.746px 17.627px; }
.la-germ__spike-e { transform-origin: 19.526px 13.87px; }
.la-germ__spike-f { transform-origin: 20.196px 6px; }
.la-germ__spike-g { transform-origin: 5px 12px; }
.la-germ__spike-h { transform-origin: 9px 20px; }
.la-germ:hover .la-germ__body, .la-germ.la-on .la-germ__body { animation: la-germ-body 1.2s both; }
.la-germ:hover .la-germ__spots, .la-germ.la-on .la-germ__spots { animation: la-germ-spots 1.2s both; }
.la-germ:hover .la-germ__fx-ink, .la-germ.la-on .la-germ__fx-ink { animation: la-germ-ink 1.2s both; }
.la-germ:hover .la-germ__flood, .la-germ.la-on .la-germ__flood { animation: la-germ-flood 1.2s both; }
.la-germ:hover .la-germ__eyes, .la-germ.la-on .la-germ__eyes { animation: la-germ-eyes 1.2s both; }
.la-germ:hover .la-germ__grin, .la-germ.la-on .la-germ__grin { animation: la-germ-grin 1.2s both; }
.la-germ:hover .la-germ__hair-even, .la-germ.la-on .la-germ__hair-even { animation: la-germ-hair-even 1.2s both; }
.la-germ:hover .la-germ__hair-odd, .la-germ.la-on .la-germ__hair-odd { animation: la-germ-hair-odd 1.2s both; }
@keyframes la-germ-body {
  0%, 31.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-germ-spots {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.83% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-germ-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-germ-flood {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  1.67% { transform: scale(0.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: scale(1); }
  77.5% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.25% { transform: scale(0.12); animation-timing-function: steps(1, end); }
  93.33%, 100% { transform: scale(0); }
}
@keyframes la-germ-eyes {
  0%, 17.5% { transform: scale(1, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: scale(1, 1); }
  73.33% { transform: scale(1, 1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: scale(1, .1); animation-timing-function: steps(1, end); }
  93.42%, 100% { transform: none; }
}
@keyframes la-germ-grin {
  0%, 25% { transform: scale(0); animation-timing-function: steps(1, end); }
  25.08% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: scale(1); }
  73.33% { transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { transform: scale(0); animation-timing-function: steps(1, end); }
  93.42%, 100% { transform: none; }
}
@keyframes la-germ-hair-even {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.5% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.17% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.5% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-germ-hair-odd {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.5% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.17% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.5% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-germ .la-germ__body, .la-germ .la-germ__spots, .la-germ .la-germ__fx-ink, .la-germ .la-germ__flood, .la-germ .la-germ__eyes, .la-germ .la-germ__grin, .la-germ .la-germ__hair-even, .la-germ .la-germ__hair-odd { animation: none !important; } }
`

export function GermIcon({ size = 24, animate, className, ...props }: GermIconProps) {
  const id = `la-germ-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-germ${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-flood`}><circle className="la-germ__flood" cx="15" cy="9" r="17" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-germ__eyes">
            <path d="M10.7 6.3 14.4 8.5A2.15 2.15 0 0 1 10.7 6.3z" fill="#000" stroke="none" />
            <path d="M19.5 6.3 15.8 8.5A2.15 2.15 0 0 0 19.5 6.3z" fill="#000" stroke="none" />
          </g>
          <path className="la-germ__grin" d="M11.6 11.5c2.3 1 4.7 1 7 0-.2 2.7-1.7 4-3.5 4s-3.3-1.3-3.5-4z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-germ__body">
        <path className="la-germ__hair-even la-germ__spike-a" d="m11 2 .925 1.848" />
        <path className="la-germ__hair-odd la-germ__spike-b" d="m16 21-1-2.472" />
        <path className="la-germ__hair-even la-germ__spike-c" d="m19 2-1 1.804" />
        <path className="la-germ__hair-odd la-germ__spike-d" d="m2 19 2.746-1.373" />
        <path className="la-germ__hair-even la-germ__spike-e" d="m22 16-2.474-2.13" />
        <path className="la-germ__hair-odd la-germ__spike-f" d="m22 5-1.804 1" />
        <path className="la-germ__hair-even la-germ__spike-g" d="m3 10 2 2" />
        <path className="la-germ__hair-odd la-germ__spike-h" d="M9 20v2" />
        <path d="M9.33 7.035c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035" />
        <g clipPath={`url(#${id}-flood)`}>
          <path className="la-germ__fx-ink" mask={`url(#${id}-face)`} fill="currentColor" stroke="none" d="M9.33 7.035c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035z" />
        </g>
        <g className="la-germ__spots">
          <path d="M13 15h.01" />
          <path d="M9 16h.01" />
          <circle cx="15" cy="9" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default GermIcon
