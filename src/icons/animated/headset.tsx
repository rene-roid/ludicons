import type { SVGProps } from 'react'

export interface HeadsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking a call: the headset tips back as its mic boom slides up into the earcup, then a flick to the other side whips
// the boom out in front of the mouth and the voice rises off its tip, wave after wave.
const css = `
.la-headset .la-headset__head { transform-box: view-box; transform-origin: 12px 11px; }
.la-headset .la-headset__fx-voice-1, .la-headset .la-headset__fx-voice-2 { opacity: 0; }
.la-headset:hover .la-headset__head, .la-headset.la-on .la-headset__head { animation: la-headset-head 1.15s both; }
.la-headset:hover .la-headset__boom, .la-headset.la-on .la-headset__boom { animation: la-headset-boom 1.15s both; }
.la-headset:hover .la-headset__fx-voice-1, .la-headset.la-on .la-headset__fx-voice-1 { animation: la-headset-voice-1 1.15s both; }
.la-headset:hover .la-headset__fx-voice-2, .la-headset.la-on .la-headset__fx-voice-2 { animation: la-headset-voice-2 1.15s both; }
@keyframes la-headset-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  42%, 68% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-headset-boom {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  18%, 27% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  42%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-headset-voice-1 {
  0%, 41.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: none; animation-timing-function: linear; }
  57% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; transform: translateY(-11px); }
}
@keyframes la-headset-voice-2 {
  0%, 57.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: none; animation-timing-function: linear; }
  73% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; transform: translateY(-11px); }
}
@media (prefers-reduced-motion: reduce) { .la-headset .la-headset__head, .la-headset .la-headset__boom, .la-headset .la-headset__fx-voice-1, .la-headset .la-headset__fx-voice-2 { animation: none !important; } }
`

export function HeadsetIcon({ size = 24, animate, className, ...props }: HeadsetIconProps) {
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
      className={`la-headset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-headset__head">
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
        <path className="la-headset__boom" pathLength={1} d="M21 16v2a4 4 0 0 1-4 4h-5" />
        <path className="la-headset__fx-voice-1" d="M10 18.6a2.8 2.8 0 0 1 4 0" />
        <path className="la-headset__fx-voice-2" d="M10 18.6a2.8 2.8 0 0 1 4 0" />
      </g>
    </svg>
  )
}

export default HeadsetIcon
