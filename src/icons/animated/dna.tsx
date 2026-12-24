import type { SVGProps } from 'react'

export interface DnaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The double helix turns: it winds up and twists a full turn about its own axis, the strands passing in front of and
// behind each other and the rungs swinging round between them.
const css = `
.la-dna__fx-helix { opacity: 0; }
.la-dna:hover .la-dna__still, .la-dna.la-on .la-dna__still { animation: la-dna-still 1.15s both; }
.la-dna:hover .la-dna__fx-helix, .la-dna.la-on .la-dna__fx-helix { animation: la-dna-helix 1.15s both; }
.la-dna:hover .la-dna__fx-helix-front, .la-dna.la-on .la-dna__fx-helix-front { animation: la-dna-helix-front 1.15s both; }
.la-dna:hover .la-dna__fx-helix-back, .la-dna.la-on .la-dna__fx-helix-back { animation: la-dna-helix-back 1.15s both; }
.la-dna:hover .la-dna__fx-helix-rungs, .la-dna.la-on .la-dna__fx-helix-rungs { animation: la-dna-helix-rungs 1.15s both; }
@keyframes la-dna-still {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.61% { opacity: 0; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 1; }
}
@keyframes la-dna-helix {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-dna-helix-front {
  0% { d: path("M-9.2-5C-7.7-5-6.1-4.4-4.6-3.5C-3.1-2.6-1.5-1.3 0 0C1.5 1.3 3.1 2.6 4.6 3.5C6.1 4.4 7.7 5 9.2 5"); animation-timing-function: steps(1, end); }
  2.61% { d: path("M-9.2-5C-7.7-5-6.1-4.4-4.6-3.5C-3.1-2.6-1.5-1.3 0 0C1.5 1.3 3.1 2.6 4.6 3.5C6.1 4.4 7.7 5 9.2 5"); animation-timing-function: linear; }
  16.93% { d: path("M-9.2-4.6C-7.7-5.1-6.1-5.1-4.6-4.6C-3.1-4.1-1.5-3.1 0-1.9C1.5-.7 3.1 .7 4.6 1.9C6.1 3.1 7.7 4.1 9.2 4.6"); animation-timing-function: linear; }
  23.37% { d: path("M-9.2-3.5C-7.7-4.4-6.1-5-4.6-5C-3.1-5-1.5-4.4 0-3.5C1.5-2.6 3.1-1.3 4.6 0C6.1 1.3 7.7 2.6 9.2 3.5"); animation-timing-function: linear; }
  28.63% { d: path("M-9.2-1.9C-7.7-3.1-6.1-4.1-4.6-4.6C-3.1-5.1-1.5-5.1 0-4.6C1.5-4.1 3.1-3.1 4.6-1.9C6.1-.7 7.7 .7 9.2 1.9"); animation-timing-function: linear; }
  33.23% { d: path("M-9.2 0C-7.7-1.3-6.1-2.6-4.6-3.5C-3.1-4.4-1.5-5 0-5C1.5-5 3.1-4.4 4.6-3.5C6.1-2.6 7.7-1.3 9.2 0"); animation-timing-function: linear; }
  33.31% { d: path("M-9.2 0C-7.7 1.3-6.1 2.6-4.6 3.5C-3.1 4.4-1.5 5 0 5C1.5 5 3.1 4.4 4.6 3.5C6.1 2.6 7.7 1.3 9.2 0"); animation-timing-function: linear; }
  37.55% { d: path("M-9.2-1.9C-7.7-.7-6.1 .7-4.6 1.9C-3.1 3.1-1.5 4.1 0 4.6C1.5 5.1 3.1 5.1 4.6 4.6C6.1 4.1 7.7 3.1 9.2 1.9"); animation-timing-function: linear; }
  41.68% { d: path("M-9.2-3.5C-7.7-2.6-6.1-1.3-4.6 0C-3.1 1.3-1.5 2.6 0 3.5C1.5 4.4 3.1 5 4.6 5C6.1 5 7.7 4.4 9.2 3.5"); animation-timing-function: linear; }
  45.62% { d: path("M-9.2-4.6C-7.7-4.1-6.1-3.1-4.6-1.9C-3.1-.7-1.5 .7 0 1.9C1.5 3.1 3.1 4.1 4.6 4.6C6.1 5.1 7.7 5.1 9.2 4.6"); animation-timing-function: linear; }
  49.57% { d: path("M-9.2-5C-7.7-5-6.1-4.4-4.6-3.5C-3.1-2.6-1.5-1.3 0 0C1.5 1.3 3.1 2.6 4.6 3.5C6.1 4.4 7.7 5 9.2 5"); animation-timing-function: linear; }
  53.51% { d: path("M-9.2-4.6C-7.7-5.1-6.1-5.1-4.6-4.6C-3.1-4.1-1.5-3.1 0-1.9C1.5-.7 3.1 .7 4.6 1.9C6.1 3.1 7.7 4.1 9.2 4.6"); animation-timing-function: linear; }
  57.45% { d: path("M-9.2-3.5C-7.7-4.4-6.1-5-4.6-5C-3.1-5-1.5-4.4 0-3.5C1.5-2.6 3.1-1.3 4.6 0C6.1 1.3 7.7 2.6 9.2 3.5"); animation-timing-function: linear; }
  61.58% { d: path("M-9.2-1.9C-7.7-3.1-6.1-4.1-4.6-4.6C-3.1-5.1-1.5-5.1 0-4.6C1.5-4.1 3.1-3.1 4.6-1.9C6.1-.7 7.7 .7 9.2 1.9"); animation-timing-function: linear; }
  65.82% { d: path("M-9.2 0C-7.7-1.3-6.1-2.6-4.6-3.5C-3.1-4.4-1.5-5 0-5C1.5-5 3.1-4.4 4.6-3.5C6.1-2.6 7.7-1.3 9.2 0"); animation-timing-function: linear; }
  65.9% { d: path("M-9.2 0C-7.7 1.3-6.1 2.6-4.6 3.5C-3.1 4.4-1.5 5 0 5C1.5 5 3.1 4.4 4.6 3.5C6.1 2.6 7.7 1.3 9.2 0"); animation-timing-function: linear; }
  70.5% { d: path("M-9.2-1.9C-7.7-.7-6.1 .7-4.6 1.9C-3.1 3.1-1.5 4.1 0 4.6C1.5 5.1 3.1 5.1 4.6 4.6C6.1 4.1 7.7 3.1 9.2 1.9"); animation-timing-function: linear; }
  75.77% { d: path("M-9.2-3.5C-7.7-2.6-6.1-1.3-4.6 0C-3.1 1.3-1.5 2.6 0 3.5C1.5 4.4 3.1 5 4.6 5C6.1 5 7.7 4.4 9.2 3.5"); animation-timing-function: linear; }
  82.2% { d: path("M-9.2-4.6C-7.7-4.1-6.1-3.1-4.6-1.9C-3.1-.7-1.5 .7 0 1.9C1.5 3.1 3.1 4.1 4.6 4.6C6.1 5.1 7.7 5.1 9.2 4.6"); animation-timing-function: linear; }
  96.52%, 100% { d: path("M-9.2-5C-7.7-5-6.1-4.4-4.6-3.5C-3.1-2.6-1.5-1.3 0 0C1.5 1.3 3.1 2.6 4.6 3.5C6.1 4.4 7.7 5 9.2 5"); }
}
@keyframes la-dna-helix-back {
  0% { d: path("M-9.2 5C-8.2 5-7.1 4.7-6.1 4.3C-5.1 3.8-4 3.2-3 2.4M3-2.4C4-3.2 5.1-3.8 6.1-4.3C7.1-4.7 8.2-5 9.2-5"); animation-timing-function: steps(1, end); }
  2.61% { d: path("M-9.2 5C-8.2 5-7.1 4.7-6.1 4.3C-5.1 3.8-4 3.2-3 2.4M3-2.4C4-3.2 5.1-3.8 6.1-4.3C7.1-4.7 8.2-5 9.2-5"); animation-timing-function: linear; }
  16.93% { d: path("M-9.2 4.6C-7.8 5-6.4 5.1-4.9 4.7C-3.5 4.3-2.1 3.5-.7 2.4M5.3-2.4C5.9-2.9 6.6-3.3 7.2-3.7C7.9-4.1 8.5-4.4 9.2-4.6"); animation-timing-function: linear; }
  23.37% { d: path("M-9.2 3.5C-7.4 4.6-5.6 5.1-3.8 4.9C-2 4.7-.2 3.8 1.6 2.4M7.6-2.4C7.9-2.6 8.1-2.8 8.4-3C8.7-3.2 8.9-3.3 9.2-3.5"); animation-timing-function: linear; }
  28.63% { d: path("M-9.2 1.9C-7 3.6-4.8 4.8-2.6 4.9C-.5 5.1 1.7 4 3.9 2.4M9.2 1.9C9.2 1.9 9.2 1.9 9.2 1.9C9.2 1.9 9.2 1.9 9.2 1.9"); animation-timing-function: linear; }
  33.23% { d: path("M-9.2 0C-6.6 2.2-4.1 4.2-1.5 4.8C1.1 5.3 3.6 4.3 6.2 2.4M9.2 0C9.2 0 9.2 0 9.2 0C9.2 0 9.2 0 9.2 0"); animation-timing-function: linear; }
  33.31% { d: path("M-9.2 0C-9.2 0-9.2 0-9.2 0C-9.2 0-9.2 0-9.2 0M-6.2-2.4C-3.6-4.3-1.1-5.3 1.5-4.8C4.1-4.2 6.6-2.2 9.2 0"); animation-timing-function: linear; }
  37.55% { d: path("M-9.2-1.9C-9.2-1.9-9.2-1.9-9.2-1.9C-9.2-1.9-9.2-1.9-9.2-1.9M-3.9-2.4C-1.7-4 .5-5.1 2.6-4.9C4.8-4.8 7-3.6 9.2-1.9"); animation-timing-function: linear; }
  41.68% { d: path("M-9.2 3.5C-8.9 3.3-8.7 3.2-8.4 3C-8.1 2.8-7.9 2.6-7.6 2.4M-1.6-2.4C.2-3.8 2-4.7 3.8-4.9C5.6-5.1 7.4-4.6 9.2-3.5"); animation-timing-function: linear; }
  45.62% { d: path("M-9.2 4.6C-8.5 4.4-7.9 4.1-7.2 3.7C-6.6 3.3-5.9 2.9-5.3 2.4M.7-2.4C2.1-3.5 3.5-4.3 4.9-4.7C6.4-5.1 7.8-5 9.2-4.6"); animation-timing-function: linear; }
  49.57% { d: path("M-9.2 5C-8.2 5-7.1 4.7-6.1 4.3C-5.1 3.8-4 3.2-3 2.4M3-2.4C4-3.2 5.1-3.8 6.1-4.3C7.1-4.7 8.2-5 9.2-5"); animation-timing-function: linear; }
  53.51% { d: path("M-9.2 4.6C-7.8 5-6.4 5.1-4.9 4.7C-3.5 4.3-2.1 3.5-.7 2.4M5.3-2.4C5.9-2.9 6.6-3.3 7.2-3.7C7.9-4.1 8.5-4.4 9.2-4.6"); animation-timing-function: linear; }
  57.45% { d: path("M-9.2 3.5C-7.4 4.6-5.6 5.1-3.8 4.9C-2 4.7-.2 3.8 1.6 2.4M7.6-2.4C7.9-2.6 8.1-2.8 8.4-3C8.7-3.2 8.9-3.3 9.2-3.5"); animation-timing-function: linear; }
  61.58% { d: path("M-9.2 1.9C-7 3.6-4.8 4.8-2.6 4.9C-.5 5.1 1.7 4 3.9 2.4M9.2 1.9C9.2 1.9 9.2 1.9 9.2 1.9C9.2 1.9 9.2 1.9 9.2 1.9"); animation-timing-function: linear; }
  65.82% { d: path("M-9.2 0C-6.6 2.2-4.1 4.2-1.5 4.8C1.1 5.3 3.6 4.3 6.2 2.4M9.2 0C9.2 0 9.2 0 9.2 0C9.2 0 9.2 0 9.2 0"); animation-timing-function: linear; }
  65.9% { d: path("M-9.2 0C-9.2 0-9.2 0-9.2 0C-9.2 0-9.2 0-9.2 0M-6.2-2.4C-3.6-4.3-1.1-5.3 1.5-4.8C4.1-4.2 6.6-2.2 9.2 0"); animation-timing-function: linear; }
  70.5% { d: path("M-9.2-1.9C-9.2-1.9-9.2-1.9-9.2-1.9C-9.2-1.9-9.2-1.9-9.2-1.9M-3.9-2.4C-1.7-4 .5-5.1 2.6-4.9C4.8-4.8 7-3.6 9.2-1.9"); animation-timing-function: linear; }
  75.77% { d: path("M-9.2 3.5C-8.9 3.3-8.7 3.2-8.4 3C-8.1 2.8-7.9 2.6-7.6 2.4M-1.6-2.4C.2-3.8 2-4.7 3.8-4.9C5.6-5.1 7.4-4.6 9.2-3.5"); animation-timing-function: linear; }
  82.2% { d: path("M-9.2 4.6C-8.5 4.4-7.9 4.1-7.2 3.7C-6.6 3.3-5.9 2.9-5.3 2.4M.7-2.4C2.1-3.5 3.5-4.3 4.9-4.7C6.4-5.1 7.8-5 9.2-4.6"); animation-timing-function: linear; }
  96.52%, 100% { d: path("M-9.2 5C-8.2 5-7.1 4.7-6.1 4.3C-5.1 3.8-4 3.2-3 2.4M3-2.4C4-3.2 5.1-3.8 6.1-4.3C7.1-4.7 8.2-5 9.2-5"); }
}
@keyframes la-dna-helix-rungs {
  0% { d: path("M0 0V0M0 0V0M-7.8-4.8V-3.5M-7.8 .7V4.8M-4.2-3.3V-2M-4.2 1.4V3.3M4.2 3.3V1.4M4.2-2V-3.3M7.8 4.8V.7M7.8-3.5V-4.8"); animation-timing-function: steps(1, end); }
  2.61% { d: path("M0 0V0M0 0V0M-7.8-4.8V-3.5M-7.8 .7V4.8M-4.2-3.3V-2M-4.2 1.4V3.3M4.2 3.3V1.4M4.2-2V-3.3M7.8 4.8V.7M7.8-3.5V-4.8"); animation-timing-function: linear; }
  16.93% { d: path("M0-1.9V-1.9M0-1.9V-1.9M-7.8-4.9V-3.4M-7.8 .7V4.9M-4.2-4.4V-2.7M-4.2 1.8V4.4M4.2 1.6V1.6M4.2 1.6V1.6M7.8 4V.6M7.8-2.8V-4"); animation-timing-function: linear; }
  23.37% { d: path("M0-3.5V0M0 0V3.5M-7.8-4.2V-2.6M-7.8 .5V4.2M-4.2-4.9V-2.6M-4.2 1.8V4.9M4.2-.3V-.3M4.2-.3V-.3M7.8 2.6V.3M7.8-1.6V-2.6"); animation-timing-function: linear; }
  28.63% { d: path("M0-4.6V0M0 0V4.6M-7.8-2.9V-1.5M-7.8 .3V2.9M-4.2-4.7V-2M-4.2 1.4V4.7M4.2-2.2V-2.2M4.2-2.2V-2.2M7.8 .7V.7M7.8 .7V.7"); animation-timing-function: linear; }
  33.27% { d: path("M0-5V0M0 0V5M-7.8 1.2V1.2M-7.8 1.2V1.2M-4.2-3.7V-1.1M-4.2 .8V3.7M4.2-3.7V-.8M4.2 1.1V3.7M7.8-1.2V-1.2M7.8-1.2V-1.2"); animation-timing-function: linear; }
  37.55% { d: path("M0-4.6V0M0 0V4.6M-7.8-.7V-.7M-7.8-.7V-.7M-4.2 2.2V2.2M-4.2 2.2V2.2M4.2-4.7V-.6M4.2 .9V4.7M7.8-2.9V-.1M7.8 .7V2.9"); animation-timing-function: linear; }
  41.68% { d: path("M0-3.5V0M0 0V3.5M-7.8 2.6V.3M-7.8-.1V-2.6M-4.2 .3V.3M-4.2 .3V.3M4.2-4.9V-.3M4.2 .4V4.9M7.8-4.2V-.1M7.8 .5V4.2"); animation-timing-function: linear; }
  45.62% { d: path("M0 1.9V1.9M0 1.9V1.9M-7.8 4V.1M-7.8 0V-4M-4.2-1.6V-1.6M-4.2-1.6V-1.6M4.2-4.4V-.1M4.2 .1V4.4M7.8-4.9V0M7.8 .1V4.9"); animation-timing-function: linear; }
  49.57% { d: path("M0 0V0M0 0V0M-7.8 4.8V0M-7.8 0V-4.8M-4.2 3.3V0M-4.2 0V-3.3M4.2-3.3V0M4.2 0V3.3M7.8-4.8V0M7.8 0V4.8"); animation-timing-function: linear; }
  53.51% { d: path("M0-1.9V-1.9M0-1.9V-1.9M-7.8 4.9V.1M-7.8 0V-4.9M-4.2 4.4V.1M-4.2-.1V-4.4M4.2 1.6V1.6M4.2 1.6V1.6M7.8-4V0M7.8 .1V4"); animation-timing-function: linear; }
  57.45% { d: path("M0 3.5V0M0 0V-3.5M-7.8 4.2V.5M-7.8-.1V-4.2M-4.2 4.9V.4M-4.2-.3V-4.9M4.2-.3V-.3M4.2-.3V-.3M7.8-2.6V-.1M7.8 .3V2.6"); animation-timing-function: linear; }
  61.58% { d: path("M0 4.6V0M0 0V-4.6M-7.8 2.9V.7M-7.8-.1V-2.9M-4.2 4.7V.9M-4.2-.6V-4.7M4.2-2.2V-2.2M4.2-2.2V-2.2M7.8 .7V.7M7.8 .7V.7"); animation-timing-function: linear; }
  65.86% { d: path("M0 5V0M0 0V-5M-7.8 1.2V1.2M-7.8 1.2V1.2M-4.2 3.7V1.1M-4.2-.8V-3.7M4.2 3.7V.8M4.2-1.1V-3.7M7.8-1.2V-1.2M7.8-1.2V-1.2"); animation-timing-function: linear; }
  70.5% { d: path("M0 4.6V0M0 0V-4.6M-7.8-.7V-.7M-7.8-.7V-.7M-4.2 2.2V2.2M-4.2 2.2V2.2M4.2 4.7V1.4M4.2-2V-4.7M7.8 2.9V.3M7.8-1.5V-2.9"); animation-timing-function: linear; }
  75.77% { d: path("M0 3.5V0M0 0V-3.5M-7.8-2.6V-1.6M-7.8 .3V2.6M-4.2 .3V.3M-4.2 .3V.3M4.2 4.9V1.8M4.2-2.6V-4.9M7.8 4.2V.5M7.8-2.6V-4.2"); animation-timing-function: linear; }
  82.2% { d: path("M0 1.9V1.9M0 1.9V1.9M-7.8-4V-2.8M-7.8 .6V4M-4.2-1.6V-1.6M-4.2-1.6V-1.6M4.2 4.4V1.8M4.2-2.7V-4.4M7.8 4.9V.7M7.8-3.4V-4.9"); animation-timing-function: linear; }
  96.52%, 100% { d: path("M0 0V0M0 0V0M-7.8-4.8V-3.5M-7.8 .7V4.8M-4.2-3.3V-2M-4.2 1.4V3.3M4.2 3.3V1.4M4.2-2V-3.3M7.8 4.8V.7M7.8-3.5V-4.8"); }
}
@media (prefers-reduced-motion: reduce) { .la-dna .la-dna__still, .la-dna .la-dna__fx-helix, .la-dna .la-dna__fx-helix-front, .la-dna .la-dna__fx-helix-back, .la-dna .la-dna__fx-helix-rungs { animation: none !important; } }
`

export function DnaIcon({ size = 24, animate, className, ...props }: DnaIconProps) {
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
      className={`la-dna${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dna__still">
        <path d="m10 16 1.5 1.5" />
        <path d="m14 8-1.5-1.5" />
        <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
        <path d="m16.5 10.5 1 1" />
        <path d="m17 6-2.891-2.891" />
        <path d="M2 15c6.667-6 13.333 0 20-6" />
        <path d="m20 9 .891.891" />
        <path d="M3.109 14.109 4 15" />
        <path d="m6.5 12.5 1 1" />
        <path d="m7 18 2.891 2.891" />
        <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
      </g>
      <g className="la-dna__fx-helix" transform="translate(12 12) rotate(-45)">
        <path className="la-dna__fx-helix-front" d="M-9.2-5C-7.7-5-6.1-4.4-4.6-3.5C-3.1-2.6-1.5-1.3 0 0C1.5 1.3 3.1 2.6 4.6 3.5C6.1 4.4 7.7 5 9.2 5" />
        <path className="la-dna__fx-helix-back" d="M-9.2 5C-8.2 5-7.1 4.7-6.1 4.3C-5.1 3.8-4 3.2-3 2.4M3-2.4C4-3.2 5.1-3.8 6.1-4.3C7.1-4.7 8.2-5 9.2-5" />
        <path className="la-dna__fx-helix-rungs" d="M0 0V0M0 0V0M-7.8-4.8V-3.5M-7.8 .7V4.8M-4.2-3.3V-2M-4.2 1.4V3.3M4.2 3.3V1.4M4.2-2V-3.3M7.8 4.8V.7M7.8-3.5V-4.8" />
      </g>
    </svg>
  )
}

export default DnaIcon
