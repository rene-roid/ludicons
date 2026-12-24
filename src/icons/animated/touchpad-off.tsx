import { type SVGProps } from 'react'

export interface TouchpadOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off: the slash pulls out and the pad closes up whole, a fingertip comes down and glides across it as in
// touchpad, then the slash strikes, the finger is gone, and the lines part on both sides of the cut.
const css = `
.la-touchpad-off .la-touchpad-off__fx-finger, .la-touchpad-off .la-touchpad-off__fx-gap-1, .la-touchpad-off .la-touchpad-off__fx-gap-2, .la-touchpad-off .la-touchpad-off__fx-gap-3 { opacity: 0; }
.la-touchpad-off:hover .la-touchpad-off__all, .la-touchpad-off.la-on .la-touchpad-off__all { animation: la-touchpad-off-all 1.1s both; }
.la-touchpad-off:hover .la-touchpad-off__fx-finger, .la-touchpad-off.la-on .la-touchpad-off__fx-finger { animation: la-touchpad-off-finger 1.1s both; }
.la-touchpad-off:hover .la-touchpad-off__fx-gap-1, .la-touchpad-off.la-on .la-touchpad-off__fx-gap-1 { animation: la-touchpad-off-gap-1 1.1s both; }
.la-touchpad-off:hover .la-touchpad-off__fx-gap-2, .la-touchpad-off.la-on .la-touchpad-off__fx-gap-2 { animation: la-touchpad-off-gap-2 1.1s both; }
.la-touchpad-off:hover .la-touchpad-off__fx-gap-3, .la-touchpad-off.la-on .la-touchpad-off__fx-gap-3 { animation: la-touchpad-off-gap-3 1.1s both; }
.la-touchpad-off:hover .la-touchpad-off__slash, .la-touchpad-off.la-on .la-touchpad-off__slash { animation: la-touchpad-off-slash 1.1s both; }
@keyframes la-touchpad-off-all {
  0%, 68.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.64% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-touchpad-off-finger {
  0%, 11.82% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.82% { opacity: 1; stroke-width: 5px; stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55% { opacity: 1; stroke-width: 5px; stroke-dasharray: 6 30; stroke-dashoffset: -2.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.09%, 51.82% { opacity: 1; stroke-width: 5px; stroke-dasharray: .01 30; stroke-dashoffset: -10.35; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.64% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 30; stroke-dashoffset: -10.35; animation-timing-function: steps(1, end); }
  63.73%, 100% { opacity: 0; stroke-width: 0px; }
}
@keyframes la-touchpad-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  7.27% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 58.18% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.09% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  69.18%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-touchpad-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  3.64% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.55%, 61.82% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.73% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  72.82%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-touchpad-off-gap-3 {
  0% { opacity: 0; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.91%, 64.55% { opacity: 1; stroke-dasharray: 1.05 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.36% { opacity: 1; stroke-dasharray: .02 9; animation-timing-function: steps(1, end); }
  76.45%, 100% { opacity: 0; stroke-dasharray: .02 9; }
}
@keyframes la-touchpad-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  14.55% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  14.64% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  56.36% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  69.09%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-touchpad-off .la-touchpad-off__all, .la-touchpad-off .la-touchpad-off__fx-finger, .la-touchpad-off .la-touchpad-off__fx-gap-1, .la-touchpad-off .la-touchpad-off__fx-gap-2, .la-touchpad-off .la-touchpad-off__fx-gap-3, .la-touchpad-off .la-touchpad-off__slash { animation: none !important; } }
`

export function TouchpadOffIcon({ size = 24, animate, className, ...props }: TouchpadOffIconProps) {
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
      className={`la-touchpad-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-touchpad-off__all">
        <path d="M12 20v-6" />
        <path d="M19.656 14H22" />
        <path d="M2 14h12" />
        <path d="M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" />
        <path d="M9.656 4H20a2 2 0 0 1 2 2v10.344" />
        <path className="la-touchpad-off__fx-gap-1" pathLength={1} d="M4 4h5.656" />
        <path className="la-touchpad-off__fx-gap-2" pathLength={1} d="M19.656 14H14" />
        <path className="la-touchpad-off__fx-gap-3" pathLength={1} d="M22 16.344V18a2 2 0 0 1-2 2" />
        <path className="la-touchpad-off__fx-finger" strokeWidth={5} d="M6.8 9h10.4" />
        <path className="la-touchpad-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default TouchpadOffIcon
