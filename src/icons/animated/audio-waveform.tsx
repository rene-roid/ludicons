import type { SVGProps } from 'react'

export interface AudioWaveformIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plucked string: the wave is pulled taut (a touch narrower), then let go. It twangs as a
// standing wave, flipping through its centre line with each swing smaller than the last, and once it
// has nearly died away the note swells back up to its shape with a soft overshoot.
const css = `
.la-audio-waveform .la-audio-waveform__wave { transform-box: view-box; transform-origin: 12px 12px; }
.la-audio-waveform:hover .la-audio-waveform__wave, .la-audio-waveform.la-on .la-audio-waveform__wave { animation: la-audio-waveform-pluck 1.1s both; }
@keyframes la-audio-waveform-pluck {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .7, .5); }
  16% { transform: scale(.94, 1.04); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  25% { transform: scale(1, -.82); animation-timing-function: ease-in-out; }
  34% { transform: scale(1, .64); animation-timing-function: ease-in-out; }
  43% { transform: scale(1, -.5); animation-timing-function: ease-in-out; }
  52% { transform: scale(1, .38); animation-timing-function: ease-in-out; }
  61% { transform: scale(1, -.28); animation-timing-function: ease-in-out; }
  69% { transform: scale(1, .3); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  84% { transform: scale(1, 1.06); animation-timing-function: ease-in-out; }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-waveform .la-audio-waveform__wave { animation: none !important; } }
`

export function AudioWaveformIcon({ size = 24, animate, className, ...props }: AudioWaveformIconProps) {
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
      className={`la-audio-waveform${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-waveform__wave" d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
    </svg>
  )
}

export default AudioWaveformIcon
