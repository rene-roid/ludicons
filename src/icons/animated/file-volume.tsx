import type { SVGProps } from 'react'

export interface FileVolumeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned right up: the speaker thumps, solid, and the sound rolls out over the whole page in bigger and bigger waves, once, and
// again; then it is turned down to its one little wave.
// Each wave stands still and lights up in its turn; the fold makes way for the biggest.
const css = `
.la-file-volume__speaker { transform-box: view-box; transform-origin: 6px 18px; }
.la-file-volume__fx-wave-2, .la-file-volume__fx-wave-3 { opacity: 0; }
.la-file-volume:hover .la-file-volume__fold, .la-file-volume.la-on .la-file-volume__fold { animation: la-file-volume-fold 1.2s both; }
.la-file-volume:hover .la-file-volume__speaker, .la-file-volume.la-on .la-file-volume__speaker { animation: la-file-volume-thump 1.2s both; }
.la-file-volume:hover .la-file-volume__cone, .la-file-volume.la-on .la-file-volume__cone { animation: la-file-volume-ink 1.2s both; }
.la-file-volume:hover .la-file-volume__wave, .la-file-volume.la-on .la-file-volume__wave { animation: la-file-volume-wave-1 1.2s both; }
.la-file-volume:hover .la-file-volume__fx-wave-2, .la-file-volume.la-on .la-file-volume__fx-wave-2 { animation: la-file-volume-wave-2 1.2s both; }
.la-file-volume:hover .la-file-volume__fx-wave-3, .la-file-volume.la-on .la-file-volume__fx-wave-3 { animation: la-file-volume-wave-3 1.2s both; }
@keyframes la-file-volume-thump {
  0% { transform: none; animation-timing-function: ease-in-out; }
  6% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { transform: scale(1.18); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42% { transform: scale(1.18); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-file-volume-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  81% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-volume-ink {
  0%, 9.9% { fill: transparent; animation-timing-function: steps(1, end); }
  10%, 72% { fill: currentColor; animation-timing-function: linear; }
  78%, 100% { fill: transparent; }
}
@keyframes la-file-volume-wave-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  64% { opacity: 0; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-volume-wave-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  47% { opacity: 1; animation-timing-function: steps(1, end); }
  72% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-volume-wave-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 1; animation-timing-function: steps(1, end); }
  47% { opacity: 0; animation-timing-function: steps(1, end); }
  53% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-volume .la-file-volume__fold, .la-file-volume .la-file-volume__speaker, .la-file-volume .la-file-volume__cone, .la-file-volume .la-file-volume__wave, .la-file-volume .la-file-volume__fx-wave-2, .la-file-volume .la-file-volume__fx-wave-3 { animation: none !important; } }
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
      <path className="la-file-volume__fx-wave-2" d="M12.35 10.47A8.7 8.7 0 0 1 16.68 18.61" />
      <path className="la-file-volume__fx-wave-3" d="M11 5.97A12.4 12.4 0 0 1 17.5 10.03" />
      <g className="la-file-volume__speaker">
        <path className="la-file-volume__cone" d="M8 14.502a.5.5 0 0 0-.826-.381l-1.893 1.631a1 1 0 0 1-.651.243H3.5a.5.5 0 0 0-.5.501v3.006a.5.5 0 0 0 .5.501h1.129a1 1 0 0 1 .652.243l1.893 1.633a.5.5 0 0 0 .826-.38z" />
      </g>
    </svg>
  )
}

export default FileVolumeIcon
