import { type SVGProps, useId } from 'react'

export interface GermOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wiped out: the slash pulls out and the germ is whole again, ink floods it, mean eyes open and it laughs with its
// hairs wriggling; then the slash strikes straight through it, its eyes turn to crosses, and the ink drains away.
const css = `
.la-germ-off__fx-ink { opacity: 0; }
.la-germ-off__flood { transform: scale(0); transform-box: view-box; transform-origin: 15px 9px; }
.la-germ-off__eyes { transform-box: view-box; transform-origin: 15px 7.4px; }
.la-germ-off__grin { transform-box: view-box; transform-origin: 15px 12px; }
.la-germ-off__hair-even, .la-germ-off__hair-odd { transform-box: view-box; transform-origin: 12px 12px; }
.la-germ-off__spike-a { transform-origin: 11.925px 3.848px; }
.la-germ-off__spike-b { transform-origin: 15px 18.528px; }
.la-germ-off__spike-c { transform-origin: 18px 3.804px; }
.la-germ-off__spike-d { transform-origin: 4.746px 17.627px; }
.la-germ-off__spike-e { transform-origin: 19.526px 13.87px; }
.la-germ-off__spike-f { transform-origin: 20.196px 6px; }
.la-germ-off__spike-g { transform-origin: 5px 12px; }
.la-germ-off__spike-h { transform-origin: 9px 20px; }
.la-germ-off__fx-whole, .la-germ-off__fx-spots, .la-germ-off__dead, .la-germ-off__slit { opacity: 0; }
.la-germ-off:hover .la-germ-off__jolt, .la-germ-off.la-on .la-germ-off__jolt { animation: la-germ-off-jolt 1.2s both; }
.la-germ-off:hover .la-germ-off__cut, .la-germ-off.la-on .la-germ-off__cut { animation: la-germ-off-cut 1.2s both; }
.la-germ-off:hover .la-germ-off__fx-whole, .la-germ-off.la-on .la-germ-off__fx-whole { animation: la-germ-off-whole 1.2s both; }
.la-germ-off:hover .la-germ-off__fx-ink, .la-germ-off.la-on .la-germ-off__fx-ink { animation: la-germ-off-ink 1.2s both; }
.la-germ-off:hover .la-germ-off__flood, .la-germ-off.la-on .la-germ-off__flood { animation: la-germ-off-flood 1.2s both; }
.la-germ-off:hover .la-germ-off__fx-spots, .la-germ-off.la-on .la-germ-off__fx-spots { animation: la-germ-off-spots 1.2s both; }
.la-germ-off:hover .la-germ-off__eyes, .la-germ-off.la-on .la-germ-off__eyes { animation: la-germ-off-eyes 1.2s both; }
.la-germ-off:hover .la-germ-off__dead, .la-germ-off.la-on .la-germ-off__dead { animation: la-germ-off-dead 1.2s both; }
.la-germ-off:hover .la-germ-off__grin, .la-germ-off.la-on .la-germ-off__grin { animation: la-germ-off-grin 1.2s both; }
.la-germ-off:hover .la-germ-off__laugh, .la-germ-off.la-on .la-germ-off__laugh { animation: la-germ-off-laugh 1.2s both; }
.la-germ-off:hover .la-germ-off__slit, .la-germ-off.la-on .la-germ-off__slit { animation: la-germ-off-slit 1.2s both; }
.la-germ-off:hover .la-germ-off__slash, .la-germ-off.la-on .la-germ-off__slash { animation: la-germ-off-slash 1.2s both; }
.la-germ-off:hover .la-germ-off__hair-even, .la-germ-off.la-on .la-germ-off__hair-even { animation: la-germ-off-hair-even 1.2s both; }
.la-germ-off:hover .la-germ-off__hair-odd, .la-germ-off.la-on .la-germ-off__hair-odd { animation: la-germ-off-hair-odd 1.2s both; }
@keyframes la-germ-off-jolt {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.17% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67%, 100% { transform: none; }
}
@keyframes la-germ-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 1; }
}
@keyframes la-germ-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 0; }
}
@keyframes la-germ-off-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.25%, 100% { opacity: 1; }
}
@keyframes la-germ-off-flood {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  9.25% { transform: scale(0.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: scale(1); }
  75% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.58% { transform: scale(0.1); animation-timing-function: steps(1, end); }
  86.67%, 100% { transform: scale(0); }
}
@keyframes la-germ-off-spots {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20%, 100% { opacity: 0; }
}
@keyframes la-germ-off-eyes {
  0%, 20.83% { transform: scale(1, .1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: scale(1, 1); animation-timing-function: steps(1, end); }
  60% { transform: scale(0); animation-timing-function: steps(1, end); }
  86.75%, 100% { transform: none; }
}
@keyframes la-germ-off-dead {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 1; }
}
@keyframes la-germ-off-grin {
  0%, 27.5% { transform: scale(0); animation-timing-function: steps(1, end); }
  27.58% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: scale(1); animation-timing-function: steps(1, end); }
  60% { transform: scale(0); animation-timing-function: steps(1, end); }
  86.75%, 100% { transform: none; }
}
@keyframes la-germ-off-laugh {
  0%, 33.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-germ-off-slit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  59.17%, 100% { opacity: 1; }
}
@keyframes la-germ-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  9.25% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-germ-off-hair-even {
  0%, 9.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-germ-off-hair-odd {
  0%, 9.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.33% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-germ-off .la-germ-off__jolt, .la-germ-off .la-germ-off__cut, .la-germ-off .la-germ-off__fx-whole, .la-germ-off .la-germ-off__fx-ink, .la-germ-off .la-germ-off__flood, .la-germ-off .la-germ-off__fx-spots, .la-germ-off .la-germ-off__eyes, .la-germ-off .la-germ-off__dead, .la-germ-off .la-germ-off__grin, .la-germ-off .la-germ-off__laugh, .la-germ-off .la-germ-off__slit, .la-germ-off .la-germ-off__slash, .la-germ-off .la-germ-off__hair-even, .la-germ-off .la-germ-off__hair-odd { animation: none !important; } }
`

export function GermOffIcon({ size = 24, animate, className, ...props }: GermOffIconProps) {
  const id = `la-germ-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-germ-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-flood`}><circle className="la-germ-off__flood" cx="15" cy="9" r="17" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-germ-off__eyes">
            <path d="M10.7 6.3 14.4 8.5A2.15 2.15 0 0 1 10.7 6.3z" fill="#000" stroke="none" />
            <path d="M19.5 6.3 15.8 8.5A2.15 2.15 0 0 0 19.5 6.3z" fill="#000" stroke="none" />
          </g>
          <path className="la-germ-off__dead" d="m11 6 2.6 2.6M13.6 6 11 8.6M16.6 6l2.6 2.6M19.2 6l-2.6 2.6" stroke="#000" strokeWidth={1.3} />
          <path className="la-germ-off__grin" d="M11.6 11.5c2.3 1 4.7 1 7 0-.2 2.7-1.7 4-3.5 4s-3.3-1.3-3.5-4z" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path className="la-germ-off__slit" d="m2 2 20 20" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g className="la-germ-off__jolt">
        <g className="la-germ-off__cut">
          <path d="m11 2 .925 1.848" />
          <path d="M13 15h.01" />
          <path d="M13.424 7.768a2 2 0 1 1 2.808 2.808" />
          <path d="m16 21-1-2.472" />
          <path d="M16.988 16.988A12 12 0 0 1 9 20a5 5 0 0 1-2.759-9.171 8.8 8.8 0 0 0 2.307-2.28" />
          <path d="m19 2-1 1.804" />
          <path d="m2 19 2.746-1.373" />
          <path d="m22 16-2.474-2.13a12 12 0 0 0 1.376-3.786 6 6 0 0 0-10.313-5.151" />
          <path d="m22 5-1.804 1" />
          <path d="m3 10 2 2" />
          <path d="M9 16h.01" />
          <path d="M9 20v2" />
        </g>
        <g mask={`url(#${id}-gap)`}>
        <g className="la-germ-off__fx-whole">
        <g className="la-germ-off__laugh">
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-even la-germ-off__spike-a" d="m11 2 .925 1.848" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-odd la-germ-off__spike-b" d="m16 21-1-2.472" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-even la-germ-off__spike-c" d="m19 2-1 1.804" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-odd la-germ-off__spike-d" d="m2 19 2.746-1.373" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-even la-germ-off__spike-e" d="m22 16-2.474-2.13" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-odd la-germ-off__spike-f" d="m22 5-1.804 1" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-even la-germ-off__spike-g" d="m3 10 2 2" />
          <path className="la-germ-off__fx-whole-hair la-germ-off__hair-odd la-germ-off__spike-h" d="M9 20v2" />
          <path className="la-germ-off__fx-whole-skin" d="M9.33 7.035c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035" />
          <g clipPath={`url(#${id}-flood)`}>
            <path className="la-germ-off__fx-ink" mask={`url(#${id}-face)`} fill="currentColor" stroke="none" d="M9.33 7.035c-.51 1.478-1.786 2.93-3.09 3.794A5 5 0 0 0 9 20a12.1 12.1 0 0 0 11.902-9.916A6 6 0 0 0 9.33 7.035z" />
          </g>
          <path className="la-germ-off__fx-spots" d="M13 15h.01M9 16h.01M13 9a2 2 0 1 0 4 0a2 2 0 1 0-4 0" />
        </g>
        </g>
        </g>
        <path className="la-germ-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default GermOffIcon
