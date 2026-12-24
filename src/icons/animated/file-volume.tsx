import type { SVGProps } from 'react'

export interface FileVolumeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned right up: the speaker goes solid and thumps, and with every beat a new wave leaves it and all the waves
// roll out one place further across the page, bigger and bigger, until they are off it; then it is turned down
// again to its one little wave. The waves travel like the ones of volume-2; the fold makes way for the biggest.
const css = `
.la-file-volume .la-file-volume__speaker { transform-box: view-box; transform-origin: 6px 18px; }
.la-file-volume .la-file-volume__fx-wave-1, .la-file-volume .la-file-volume__fx-wave-2, .la-file-volume .la-file-volume__fx-wave-3, .la-file-volume .la-file-volume__fx-wave-4 { opacity: 0; }
.la-file-volume:hover .la-file-volume__fold, .la-file-volume.la-on .la-file-volume__fold { animation: la-file-volume-fold 1.25s both; }
.la-file-volume:hover .la-file-volume__speaker, .la-file-volume.la-on .la-file-volume__speaker { animation: la-file-volume-speaker 1.25s both; }
.la-file-volume:hover .la-file-volume__cone, .la-file-volume.la-on .la-file-volume__cone { animation: la-file-volume-cone 1.25s both; }
.la-file-volume:hover .la-file-volume__wave, .la-file-volume.la-on .la-file-volume__wave { animation: la-file-volume-wave 1.25s both; }
.la-file-volume:hover .la-file-volume__fx-wave-1, .la-file-volume.la-on .la-file-volume__fx-wave-1 { animation: la-file-volume-show-wave-1 1.25s both; }
.la-file-volume:hover .la-file-volume__fx-wave-2, .la-file-volume.la-on .la-file-volume__fx-wave-2 { animation: la-file-volume-show-wave-2 1.25s both; }
.la-file-volume:hover .la-file-volume__fx-wave-3, .la-file-volume.la-on .la-file-volume__fx-wave-3 { animation: la-file-volume-show-wave-3 1.25s both; }
.la-file-volume:hover .la-file-volume__fx-wave-4, .la-file-volume.la-on .la-file-volume__fx-wave-4 { animation: la-file-volume-show-wave-4 1.25s both; }
@keyframes la-file-volume-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  88.96%, 100% { opacity: 1; }
}
@keyframes la-file-volume-speaker {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.8% { transform: scale(.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.4% { transform: scale(1.18); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.2% { transform: scale(.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.8% { transform: scale(1.18); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  47.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6% { transform: scale(.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.2% { transform: scale(1.18); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  73.6%, 100% { transform: none; }
}
@keyframes la-file-volume-cone {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  7.2% { fill: currentColor; animation-timing-function: steps(1, end); }
  80% { fill: currentColor; animation-timing-function: linear; }
  87.2%, 100% { fill: transparent; }
}
@keyframes la-file-volume-wave {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.2% { opacity: 0; animation-timing-function: steps(1, end); }
  80.8%, 100% { opacity: 1; }
}
@keyframes la-file-volume-show-wave-1 {
  0% { opacity: 0; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  24.8% { opacity: 1; d: path("M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61"); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; d: path("M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  51.2% { opacity: 1; d: path("M11 5.97A12.4 12.4 0 0 1 17.5 10.03"); animation-timing-function: steps(1, end); }
  60% { opacity: 1; d: path("M11 5.97A12.4 12.4 0 0 1 17.5 10.03"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  67.2%, 100% { opacity: 0; d: path("M12.6 3.2A15.5 15.5 0 0 1 17.2 5.4"); }
}
@keyframes la-file-volume-show-wave-2 {
  0% { opacity: 0; d: path("M11.05 17.3A1.6 1.6 0 0 1 11.05 18.7"); animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; d: path("M11.05 17.3A1.6 1.6 0 0 1 11.05 18.7"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  24.8% { opacity: 1; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  51.2% { opacity: 1; d: path("M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61"); animation-timing-function: steps(1, end); }
  60% { opacity: 1; d: path("M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  77.6% { opacity: 1; d: path("M11 5.97A12.4 12.4 0 0 1 17.5 10.03"); animation-timing-function: steps(1, end); }
  88.8%, 100% { opacity: 0; d: path("M11 5.97A12.4 12.4 0 0 1 17.5 10.03"); }
}
@keyframes la-file-volume-show-wave-3 {
  0% { opacity: 0; d: path("M11.05 17.3A1.6 1.6 0 0 1 11.05 18.7"); animation-timing-function: steps(1, end); }
  33.6% { opacity: 1; d: path("M11.05 17.3A1.6 1.6 0 0 1 11.05 18.7"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  51.2% { opacity: 1; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: steps(1, end); }
  60% { opacity: 1; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  77.6% { opacity: 1; d: path("M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61"); animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; d: path("M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61"); }
}
@keyframes la-file-volume-show-wave-4 {
  0% { opacity: 0; d: path("M11.05 17.3A1.6 1.6 0 0 1 11.05 18.7"); animation-timing-function: steps(1, end); }
  60% { opacity: 1; d: path("M11.05 17.3A1.6 1.6 0 0 1 11.05 18.7"); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  77.6% { opacity: 1; d: path("M12 15A5 5 0 0 1 12 21"); animation-timing-function: steps(1, end); }
  80.8%, 100% { opacity: 0; d: path("M12 15A5 5 0 0 1 12 21"); }
}
@media (prefers-reduced-motion: reduce) { .la-file-volume .la-file-volume__fold, .la-file-volume .la-file-volume__speaker, .la-file-volume .la-file-volume__cone, .la-file-volume .la-file-volume__wave, .la-file-volume .la-file-volume__fx-wave-1, .la-file-volume .la-file-volume__fx-wave-2, .la-file-volume .la-file-volume__fx-wave-3, .la-file-volume .la-file-volume__fx-wave-4 { animation: none !important; } }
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
      <path className="la-file-volume__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-volume__wave" d="M12 15a5 5 0 0 1 0 6" />
      <path className="la-file-volume__fx-wave-1" d="M12 15A5 5 0 0 1 12 21" />
      <path className="la-file-volume__fx-wave-2" d="M12 15A5 5 0 0 1 12 21" />
      <path className="la-file-volume__fx-wave-3" d="M12 15A5 5 0 0 1 12 21" />
      <path className="la-file-volume__fx-wave-4" d="M12 15A5 5 0 0 1 12 21" />
      <g className="la-file-volume__speaker">
        <path className="la-file-volume__cone" d="M8 14.502a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z" />
      </g>
    </svg>
  )
}

export default FileVolumeIcon
