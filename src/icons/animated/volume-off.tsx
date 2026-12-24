import { type SVGProps } from 'react'

export interface VolumeOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash pulls back, the speaker and its waves heal and play one beat like volume-2; then the slash strikes, the sound is cut
// off, and it is knocked back a little by the blow.
const css = `
.la-volume-off .la-volume-off__fx-whole, .la-volume-off .la-volume-off__fx-new { opacity: 0; }
.la-volume-off .la-volume-off__near { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-off .la-volume-off__fx-new { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-off .la-volume-off__far { transform-box: view-box; transform-origin: 13px 12px; }
.la-volume-off:hover .la-volume-off__knock, .la-volume-off.la-on .la-volume-off__knock { animation: la-volume-off-knock 0.88s both; }
.la-volume-off:hover .la-volume-off__cut, .la-volume-off.la-on .la-volume-off__cut { animation: la-volume-off-cut 0.88s both; }
.la-volume-off:hover .la-volume-off__fx-whole, .la-volume-off.la-on .la-volume-off__fx-whole { animation: la-volume-off-whole 0.88s both; }
.la-volume-off:hover .la-volume-off__far, .la-volume-off.la-on .la-volume-off__far { animation: la-volume-off-far 0.88s both; }
.la-volume-off:hover .la-volume-off__near, .la-volume-off.la-on .la-volume-off__near { animation: la-volume-off-near 0.88s both; }
.la-volume-off:hover .la-volume-off__fx-new, .la-volume-off.la-on .la-volume-off__fx-new { animation: la-volume-off-new 0.88s both; }
.la-volume-off:hover .la-volume-off__slash, .la-volume-off.la-on .la-volume-off__slash { animation: la-volume-off-slash 0.88s both; }
@keyframes la-volume-off-knock {
  0%, 65.34% { transform: none; animation-timing-function: steps(1, end); }
  65.91% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.91%, 100% { transform: none; }
}
@keyframes la-volume-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.09% { opacity: 0; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 1; }
}
@keyframes la-volume-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.09% { opacity: 1; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; }
}
@keyframes la-volume-off-far {
  0%, 14.77% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, .2, .8, 1); }
  29.55% { opacity: 1; transform: scale(1.12); stroke-width: 0px; animation-timing-function: steps(1, end); }
  60.23%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-off-near {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  19.32% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  26.93% { opacity: 1; transform: translate(-1.32px, 0px) scale(1.68, 1.46); stroke-width: 1.27px; animation-timing-function: linear; }
  34.55% { opacity: 1; transform: translate(-2.25px, 0px) scale(2.16, 1.79); stroke-width: 1.01px; animation-timing-function: linear; }
  42.16% { opacity: 1; transform: translate(-2.83px, 0px) scale(2.45, 2); stroke-width: 0.9px; animation-timing-function: linear; }
  49.77% { opacity: 1; transform: translate(-3.11px, 0px) scale(2.6, 2.1); stroke-width: 0.85px; animation-timing-function: linear; }
  57.39% { opacity: 1; transform: translate(-3.18px, 0px) scale(2.64, 2.12); stroke-width: 0.84px; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-off-new {
  0% { opacity: 0; transform: scale(.45); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  29.55% { opacity: 1; transform: scale(0.45); stroke-width: 4.44px; animation-timing-function: linear; }
  35.11% { opacity: 1; transform: scale(0.68); stroke-width: 2.95px; animation-timing-function: linear; }
  40.68% { opacity: 1; transform: scale(0.84); stroke-width: 2.38px; animation-timing-function: linear; }
  46.25% { opacity: 1; transform: scale(0.94); stroke-width: 2.13px; animation-timing-function: linear; }
  51.82% { opacity: 1; transform: scale(0.99); stroke-width: 2.02px; animation-timing-function: linear; }
  57.39% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  62.5%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.77% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  15% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  55.68% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.91%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-volume-off .la-volume-off__knock, .la-volume-off .la-volume-off__cut, .la-volume-off .la-volume-off__fx-whole, .la-volume-off .la-volume-off__far, .la-volume-off .la-volume-off__near, .la-volume-off .la-volume-off__fx-new, .la-volume-off .la-volume-off__slash { animation: none !important; } }
`

export function VolumeOffIcon({ size = 24, animate, className, ...props }: VolumeOffIconProps) {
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
      className={`la-volume-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-volume-off__knock">
        <g className="la-volume-off__cut">
          <path d="M16 9a5 5 0 0 1 .95 2.293" />
          <path d="M19.364 5.636a9 9 0 0 1 1.889 9.96" />
          <path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" />
          <path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686" />
        </g>
        <g className="la-volume-off__fx-whole">
          <path className="la-volume-off__fx-whole-s" d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
          <path className="la-volume-off__fx-whole-s la-volume-off__near" d="M16 9a5 5 0 0 1 0 6" />
          <path className="la-volume-off__fx-whole-s la-volume-off__far" d="M19.364 18.364a9 9 0 0 0 0-12.728" />
          <path className="la-volume-off__fx-new" d="M16 9a5 5 0 0 1 0 6" />
        </g>
        <path className="la-volume-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default VolumeOffIcon
