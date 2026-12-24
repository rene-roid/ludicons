import type { SVGProps } from 'react'

export interface FileVolumeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned up: with every beat the speaker thumps solid and pushes a wave out across the page, and a second, bigger one follows
// it; after the second beat it is turned down again to its one little wave.
const css = `
.la-file-volume .la-file-volume__fx-wave { opacity: 0; }
.la-file-volume .la-file-volume__speaker, .la-file-volume .la-file-volume__wave, .la-file-volume .la-file-volume__fx-wave { transform-box: view-box; transform-origin: 8px 18px; }
.la-file-volume:hover .la-file-volume__speaker, .la-file-volume.la-on .la-file-volume__speaker { animation: la-file-volume-speaker 1.05s both; }
.la-file-volume:hover .la-file-volume__cone, .la-file-volume.la-on .la-file-volume__cone { animation: la-file-volume-cone 1.05s both; }
.la-file-volume:hover .la-file-volume__wave, .la-file-volume.la-on .la-file-volume__wave { animation: la-file-volume-wave 1.05s both; }
.la-file-volume:hover .la-file-volume__fx-wave, .la-file-volume.la-on .la-file-volume__fx-wave { animation: la-file-volume-wave-2 1.05s both; }
@keyframes la-file-volume-speaker {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.619% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.286% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.095%, 41.905% { transform: scale(.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.571% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.952%, 100% { transform: none; }
}
@keyframes la-file-volume-cone {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  10.476% { fill: currentColor; animation-timing-function: steps(1, end); }
  83.81%, 100% { fill: transparent; }
}
@keyframes la-file-volume-wave {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.571% { opacity: 1; transform: scale(.75); stroke-width: 2.6; animation-timing-function: steps(1, end); }
  9.048% { opacity: 0; transform: scale(.7); stroke-width: 4; animation-timing-function: steps(1, end); }
  12.381% { opacity: 1; transform: scale(.7); stroke-width: 4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.81% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  41.905% { opacity: 0; transform: scale(.7); stroke-width: 4; animation-timing-function: steps(1, end); }
  46.667% { opacity: 1; transform: scale(.7); stroke-width: 4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.048%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-file-volume-wave-2 {
  0% { opacity: 0; transform: scale(.75); stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0.025; animation-timing-function: steps(1, end); }
  19.048% { opacity: 1; transform: scale(.75); stroke-width: 4; stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.476% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0.025; animation-timing-function: steps(1, end); }
  41.905% { opacity: 0; transform: scale(.75); stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0.025; animation-timing-function: steps(1, end); }
  53.333% { opacity: 1; transform: scale(.75); stroke-width: 4; stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.762%, 81.905% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0.025; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.333% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 0.12 1.1; stroke-dashoffset: -0.44; animation-timing-function: steps(1, end); }
  93.429%, 100% { opacity: 0; transform: none; stroke-dasharray: 0.12 1.1; stroke-dashoffset: -0.44; }
}
@media (prefers-reduced-motion: reduce) { .la-file-volume .la-file-volume__speaker, .la-file-volume .la-file-volume__cone, .la-file-volume .la-file-volume__wave, .la-file-volume .la-file-volume__fx-wave { animation: none !important; } }
`

export function FileVolumeIcon({ size = 24, animate, className, ...props }: FileVolumeIconProps) {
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
      className={`la-file-volume${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 11.55V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-1.95" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-volume__wave" d="M12 15a5 5 0 0 1 0 6" />
      <path className="la-file-volume__fx-wave" pathLength={1} d="M13.59 11.34A8.7 8.7 0 0 1 16.5 19.8" />
      <g className="la-file-volume__speaker">
        <path className="la-file-volume__cone" d="M8 14.502a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z" />
      </g>
    </svg>
  )
}

export default FileVolumeIcon
