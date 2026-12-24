import { type SVGProps, useId } from 'react'

export interface PaletteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mixing paint: a fat dab of colour is squeezed out on each of the four spots, one after another, and a brush is
// dragged round through them all, smearing them into one thick stroke; as it leaves, the paint dries up from where it
// began.
const css = `
.la-palette { overflow: visible; }
.la-palette .la-palette__fx-dab-a, .la-palette .la-palette__fx-dab-b, .la-palette .la-palette__fx-dab-c, .la-palette .la-palette__fx-dab-d, .la-palette .la-palette__fx-brush, .la-palette .la-palette__fx-paint { opacity: 0; }
.la-palette .la-palette__fx-brush { transform-box: view-box; transform-origin: 0 0; }
.la-palette:hover .la-palette__fx-dab-a, .la-palette.la-on .la-palette__fx-dab-a { animation: la-palette-prop-dab-a 1.2s both; }
.la-palette:hover .la-palette__fx-dab-b, .la-palette.la-on .la-palette__fx-dab-b { animation: la-palette-prop-dab-b 1.2s both; }
.la-palette:hover .la-palette__fx-dab-c, .la-palette.la-on .la-palette__fx-dab-c { animation: la-palette-prop-dab-c 1.2s both; }
.la-palette:hover .la-palette__fx-dab-d, .la-palette.la-on .la-palette__fx-dab-d { animation: la-palette-prop-dab-d 1.2s both; }
.la-palette:hover .la-palette__fx-brush, .la-palette.la-on .la-palette__fx-brush { animation: la-palette-prop-brush 1.2s both; }
.la-palette:hover .la-palette__fx-paint, .la-palette.la-on .la-palette__fx-paint { animation: la-palette-prop-paint 1.2s both; }
@keyframes la-palette-prop-dab-a {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; stroke-width: 5.4; animation-timing-function: linear; }
  73.33% { opacity: 1; stroke-width: 5.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-palette-prop-dab-b {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  6.75% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83% { opacity: 1; stroke-width: 5.4; animation-timing-function: linear; }
  75.83% { opacity: 1; stroke-width: 5.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  86.75%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-palette-prop-dab-c {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  13.42% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { opacity: 1; stroke-width: 5.4; animation-timing-function: linear; }
  80% { opacity: 1; stroke-width: 5.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-palette-prop-dab-d {
  0% { opacity: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  20.08% { opacity: 1; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.17% { opacity: 1; stroke-width: 5.4; animation-timing-function: linear; }
  85% { opacity: 1; stroke-width: 5.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  95.92%, 100% { opacity: 0; stroke-width: 2; }
}
@keyframes la-palette-prop-brush {
  0% { opacity: 0; transform: translate(-2.06px, 9.72px) rotate(-72deg) scale(0.5); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translate(-2.06px, 9.72px) rotate(-72deg) scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83%, 37.5% { opacity: 1; transform: translate(6.5px, 12.5px) rotate(-72deg); animation-timing-function: linear; }
  39.58% { opacity: 1; transform: translate(6.49px, 12.39px) rotate(-71.7deg); animation-timing-function: linear; }
  41.67% { opacity: 1; transform: translate(6.47px, 12.16px) rotate(-69.7deg); animation-timing-function: linear; }
  43.75% { opacity: 1; transform: translate(6.49px, 11.36px) rotate(-64.3deg); animation-timing-function: linear; }
  45.83% { opacity: 1; transform: translate(6.75px, 10.02px) rotate(-53.6deg); animation-timing-function: linear; }
  47.92% { opacity: 1; transform: translate(7.99px, 7.93px) rotate(-36.1deg); animation-timing-function: linear; }
  50% { opacity: 1; transform: translate(11.1px, 6.4px) rotate(-10deg); animation-timing-function: linear; }
  52.08% { opacity: 1; transform: translate(14.48px, 6.86px) rotate(16.1deg); animation-timing-function: linear; }
  54.17% { opacity: 1; transform: translate(16.34px, 8.37px) rotate(33.6deg); animation-timing-function: linear; }
  56.25% { opacity: 1; transform: translate(17.11px, 9.58px) rotate(44.3deg); animation-timing-function: linear; }
  58.33% { opacity: 1; transform: translate(17.41px, 10.26px) rotate(49.7deg); animation-timing-function: linear; }
  60.42% { opacity: 1; transform: translate(17.5px, 10.5px) rotate(51.7deg); animation-timing-function: linear; }
  62.5% { opacity: 1; transform: translate(17.5px, 10.5px) rotate(52deg); animation-timing-function: linear; }
  70.83% { opacity: 1; transform: translate(17.5px, 10.5px) rotate(52deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17% { opacity: 1; transform: translate(24.59px, 4.96px) rotate(52deg) scale(0.5); animation-timing-function: steps(1, end); }
  79.25%, 100% { opacity: 0; transform: translate(24.59px, 4.96px) rotate(52deg) scale(0.5); }
}
@keyframes la-palette-prop-paint {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  39.58% { opacity: 1; stroke-dasharray: 0.022 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.67% { opacity: 1; stroke-dasharray: 0.039 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  43.75% { opacity: 1; stroke-dasharray: 0.084 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  45.83% { opacity: 1; stroke-dasharray: 0.171 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.92% { opacity: 1; stroke-dasharray: 0.315 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 0.53 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.08% { opacity: 1; stroke-dasharray: 0.745 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  54.17% { opacity: 1; stroke-dasharray: 0.889 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.25% { opacity: 1; stroke-dasharray: 0.976 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  58.33% { opacity: 1; stroke-dasharray: 1.021 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60.42% { opacity: 1; stroke-dasharray: 1.038 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.5% { opacity: 1; stroke-dasharray: 1.04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.83% { opacity: 1; stroke-dasharray: 1.04 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67% { opacity: 1; stroke-dasharray: 1.04 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  86.75%, 100% { opacity: 0; stroke-dasharray: 1.04 3; stroke-dashoffset: -0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-palette .la-palette__fx-dab-a, .la-palette .la-palette__fx-dab-b, .la-palette .la-palette__fx-dab-c, .la-palette .la-palette__fx-dab-d, .la-palette .la-palette__fx-brush, .la-palette .la-palette__fx-paint { animation: none !important; } }
`

export function PaletteIcon({ size = 24, animate, className, ...props }: PaletteIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-palette-clear-${uid}`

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
      className={`la-palette${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
            <path className="la-palette__fx-brush" fill="black" stroke="black" strokeWidth={3} d="M0 0c-2.6-1.6-2.4-4.4-1.6-6l.5-8.4h2.2l.5 8.4c.8 1.6 1 4.4-1.6 6z" />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      </g>
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <path className="la-palette__fx-dab-a" d="M6.5 12.5h.01" />
      <path className="la-palette__fx-dab-b" d="M8.5 7.5h.01" />
      <path className="la-palette__fx-dab-c" d="M13.5 6.5h.01" />
      <path className="la-palette__fx-dab-d" d="M17.5 10.5h.01" />
      <path className="la-palette__fx-paint" pathLength={1} strokeWidth={5.4} d="M6.5 12.5C6.3 10.6 7 8.6 8.5 7.5 9.9 6.4 11.8 6.1 13.5 6.5 15.4 7 16.8 8.5 17.5 10.5" />
      <path className="la-palette__fx-brush" fill="currentColor" stroke="none" d="M0 0c-2.6-1.6-2.4-4.4-1.6-6h3.2c.8 1.6 1 4.4-1.6 6zM-1.5-6.9l.4-7.5a1.1 1.1 0 0 1 2.2 0l.4 7.5z" />
    </svg>
  )
}

export default PaletteIcon
