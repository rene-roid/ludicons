import { type SVGProps } from 'react'

export interface PaletteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mixing colours: the four dabs of paint swell one after another and are drawn together into one thick stroke
// round the palette; it holds a beat, and the paint runs dry from where it began, leaving each dab in its
// place.
const css = `
.la-palette .la-palette__fx-dab-a, .la-palette .la-palette__fx-dab-b, .la-palette .la-palette__fx-dab-c, .la-palette .la-palette__fx-dab-d, .la-palette .la-palette__fx-paint { opacity: 0; }
.la-palette:hover .la-palette__fx-dab-a, .la-palette.la-on .la-palette__fx-dab-a { animation: la-palette-dab-a 1.15s both; }
.la-palette:hover .la-palette__fx-dab-b, .la-palette.la-on .la-palette__fx-dab-b { animation: la-palette-dab-b 1.15s both; }
.la-palette:hover .la-palette__fx-dab-c, .la-palette.la-on .la-palette__fx-dab-c { animation: la-palette-dab-c 1.15s both; }
.la-palette:hover .la-palette__fx-dab-d, .la-palette.la-on .la-palette__fx-dab-d { animation: la-palette-dab-d 1.15s both; }
.la-palette:hover .la-palette__fx-paint, .la-palette.la-on .la-palette__fx-paint { animation: la-palette-paint 1.15s both; }
@keyframes la-palette-dab-a {
  0% { opacity: 1; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 62% { opacity: 1; stroke-width: 5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80% { opacity: 1; stroke-width: 2.9; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-width: 2.9; }
}
@keyframes la-palette-dab-b {
  0% { opacity: 0; stroke-width: 3; animation-timing-function: steps(1, end); }
  7% { opacity: 1; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 66.2% { opacity: 1; stroke-width: 5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.2% { opacity: 1; stroke-width: 2.9; animation-timing-function: steps(1, end); }
  84.3%, 100% { opacity: 0; stroke-width: 2.9; }
}
@keyframes la-palette-dab-c {
  0% { opacity: 0; stroke-width: 3; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 70.4% { opacity: 1; stroke-width: 5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.4% { opacity: 1; stroke-width: 2.9; animation-timing-function: steps(1, end); }
  88.5%, 100% { opacity: 0; stroke-width: 2.9; }
}
@keyframes la-palette-dab-d {
  0% { opacity: 0; stroke-width: 3; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 74.6% { opacity: 1; stroke-width: 5; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.6% { opacity: 1; stroke-width: 2.9; animation-timing-function: steps(1, end); }
  92.7%, 100% { opacity: 0; stroke-width: 2.9; }
}
@keyframes la-palette-paint {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  48%, 57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; }
}
@media (prefers-reduced-motion: reduce) { .la-palette .la-palette__fx-dab-a, .la-palette .la-palette__fx-dab-b, .la-palette .la-palette__fx-dab-c, .la-palette .la-palette__fx-dab-d, .la-palette .la-palette__fx-paint { animation: none !important; } }
`

export function PaletteIcon({ size = 24, animate, className, ...props }: PaletteIconProps) {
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
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <path className="la-palette__fx-dab-a" d="M6.5 12.5h.01" />
      <path className="la-palette__fx-dab-b" d="M8.5 7.5h.01" />
      <path className="la-palette__fx-dab-c" d="M13.5 6.5h.01" />
      <path className="la-palette__fx-dab-d" d="M17.5 10.5h.01" />
      <path className="la-palette__fx-paint" pathLength={1} strokeWidth={5} d="M6.5 12.5C6.3 10.6 7 8.6 8.5 7.5 9.9 6.4 11.8 6.1 13.5 6.5 15.4 7 16.8 8.5 17.5 10.5" />
    </svg>
  )
}

export default PaletteIcon
