import { type SVGProps, useId } from 'react'

export interface TestTubeDiagonalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Corked: a stopper is pushed into the mouth, the liquid turns dark, fizzes and builds up behind it, and the stopper
// is shot off with a spray of fizz; then the tube settles and clears.
const css = `
.la-test-tube-diagonal { overflow: visible; }
.la-test-tube-diagonal__fx-brew, .la-test-tube-diagonal__fx-cork, .la-test-tube-diagonal__fx-ray-a, .la-test-tube-diagonal__fx-ray-b, .la-test-tube-diagonal__fx-ray-c { opacity: 0; }
.la-test-tube-diagonal__fx-cork { transform-box: fill-box; transform-origin: center; }
.la-test-tube-diagonal__fx-bub-a, .la-test-tube-diagonal__fx-bub-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__line, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__line { animation: la-test-tube-diagonal-line 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__tube, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__tube { animation: la-test-tube-diagonal-tube 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-brew, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-brew { animation: la-test-tube-diagonal-brew 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-bub-a, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-bub-a { animation: la-test-tube-diagonal-bub-a 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-bub-b, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-bub-b { animation: la-test-tube-diagonal-bub-b 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-cork, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-cork { animation: la-test-tube-diagonal-cork 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-ray-a, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-ray-a { animation: la-test-tube-diagonal-ray-a 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-ray-b, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-ray-b { animation: la-test-tube-diagonal-ray-b 1.2s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-ray-c, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-ray-c { animation: la-test-tube-diagonal-ray-c 1.2s both; }
@keyframes la-test-tube-diagonal-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16.67% { opacity: 0; animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 1; }
}
@keyframes la-test-tube-diagonal-tube {
  0%, 7.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67% { transform: translate(-0.7px, 0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { transform: none; }
  51.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.67%, 100% { transform: none; }
}
@keyframes la-test-tube-diagonal-brew {
  0% { opacity: 0; transform: translate(-6px, 23px); animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: translate(-6px, 23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { opacity: 1; transform: translate(-6px, 15px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { opacity: 1; transform: translate(-2px, 11.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.67% { opacity: 1; transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { opacity: 1; transform: translate(-3px, 11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67% { opacity: 1; transform: translate(-6px, 24px); animation-timing-function: steps(1, end); }
  91.75%, 100% { opacity: 0; transform: translate(-6px, 24px); }
}
@keyframes la-test-tube-diagonal-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.7); animation-timing-function: linear; }
  36.67% { opacity: 1; transform: translate(7px, -7px); animation-timing-function: steps(1, end); }
  36.75% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; transform: scale(.7); animation-timing-function: linear; }
  60% { opacity: 1; transform: translate(7px, -7px); animation-timing-function: steps(1, end); }
  60.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-test-tube-diagonal-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(.7); animation-timing-function: linear; }
  46.67% { opacity: 1; transform: translate(8px, -8px); animation-timing-function: steps(1, end); }
  46.75%, 100% { opacity: 0; transform: none; }
}
@keyframes la-test-tube-diagonal-cork {
  0% { opacity: 0; transform: translate(5px, -5px); animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; transform: translate(4px, -4px) scale(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.33% { opacity: 1; transform: none; }
  39.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { opacity: 1; transform: translate(.8px, -.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.5% { opacity: 1; transform: translate(8px, -7px) rotate(120deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.17% { opacity: 1; transform: translate(12px, -1px) rotate(260deg) scale(.4); animation-timing-function: steps(1, end); }
  79.25%, 100% { opacity: 0; transform: translate(12px, -1px); }
}
@keyframes la-test-tube-diagonal-ray-a {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.1; }
}
@keyframes la-test-tube-diagonal-ray-b {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  55.83% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  77.58%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.1; }
}
@keyframes la-test-tube-diagonal-ray-c {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  75.08%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-test-tube-diagonal .la-test-tube-diagonal__line, .la-test-tube-diagonal .la-test-tube-diagonal__tube, .la-test-tube-diagonal .la-test-tube-diagonal__fx-brew, .la-test-tube-diagonal .la-test-tube-diagonal__fx-bub-a, .la-test-tube-diagonal .la-test-tube-diagonal__fx-bub-b, .la-test-tube-diagonal .la-test-tube-diagonal__fx-cork, .la-test-tube-diagonal .la-test-tube-diagonal__fx-ray-a, .la-test-tube-diagonal .la-test-tube-diagonal__fx-ray-b, .la-test-tube-diagonal .la-test-tube-diagonal__fx-ray-c { animation: none !important; } }
`

export function TestTubeDiagonalIcon({ size = 24, animate, className, ...props }: TestTubeDiagonalIconProps) {
  const id = `la-test-tube-diagonal-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-test-tube-diagonal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><path d="M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3z" /></clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-test-tube-diagonal__fx-bub-a" cx="6.2" cy="18.2" r="1.2" fill="#000" stroke="none" />
          <circle className="la-test-tube-diagonal__fx-bub-b" cx="5" cy="18.6" r="1.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-test-tube-diagonal__fx-cork" fill="currentColor" stroke="none" d="M17.6 3.6 20.4-1.4Q21-2 21.7-1.4L25.4 2.3Q26 3 25.4 3.6L20.4 6.4z" />
      <path className="la-test-tube-diagonal__fx-ray-a" pathLength={1} d="M17.5-.5 18.3-4" />
      <path className="la-test-tube-diagonal__fx-ray-b" pathLength={1} d="M21.8 2.2 24.6-.6" />
      <path className="la-test-tube-diagonal__fx-ray-c" pathLength={1} d="M24.5 6.5 28 5.7" />
      <g className="la-test-tube-diagonal__tube">
        <path className="la-test-tube-diagonal__line" d="M12 16H4" />
        <g clipPath={`url(#${id}-glass)`}>
          <g mask={`url(#${id}-fizz)`}>
            <path className="la-test-tube-diagonal__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0 4-1.5 6 0V26H0z" />
          </g>
        </g>
        <path d="M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3" />
        <path d="m16 2 6 6" />
      </g>
    </svg>
  )
}

export default TestTubeDiagonalIcon
