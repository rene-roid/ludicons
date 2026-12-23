import { useId } from 'react'
import type { SVGProps } from 'react'

export interface FlashlightOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Batteries dead: the slash slips off and the flashlight swings down and catches a pair of blinking eyes in its beam,
// but the light sputters and dies; it swings back up and is crossed out.
const css = `
.la-flashlight-off .la-flashlight-off__torch { transform-box: view-box; transform-origin: 12px 12px; }
.la-flashlight-off .la-flashlight-off__fx-beam { opacity: 0; }
.la-flashlight-off .la-flashlight-off__eye { transform-box: fill-box; transform-origin: center; }
.la-flashlight-off .la-flashlight-off__fx-whole { opacity: 0; }
.la-flashlight-off:hover .la-flashlight-off__torch, .la-flashlight-off.la-on .la-flashlight-off__torch { animation: la-flashlight-off-torch 1.45s both; }
.la-flashlight-off:hover .la-flashlight-off__part, .la-flashlight-off.la-on .la-flashlight-off__part { animation: la-flashlight-off-part 1.45s both; }
.la-flashlight-off:hover .la-flashlight-off__fx-whole, .la-flashlight-off.la-on .la-flashlight-off__fx-whole { animation: la-flashlight-off-whole 1.45s both; }
.la-flashlight-off:hover .la-flashlight-off__slash, .la-flashlight-off.la-on .la-flashlight-off__slash { animation: la-flashlight-off-slash 1.45s both; }
.la-flashlight-off:hover .la-flashlight-off__fx-beam, .la-flashlight-off.la-on .la-flashlight-off__fx-beam { animation: la-flashlight-off-beam 1.45s both; }
.la-flashlight-off:hover .la-flashlight-off__eye, .la-flashlight-off.la-on .la-flashlight-off__eye { animation: la-flashlight-off-eye 1.45s both; }
@keyframes la-flashlight-off-torch {
  0%, 8% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: translate(-5px, 5px) rotate(45deg) scale(.6); stroke-width: 3.2; animation-timing-function: linear; }
  66% { transform: translate(-5px, 5px) rotate(45deg) scale(.6); stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-flashlight-off-part {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-flashlight-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-flashlight-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.9% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  11% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  86% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-flashlight-off-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  52% { opacity: 0; animation-timing-function: steps(1, end); }
  55% { opacity: 1; animation-timing-function: steps(1, end); }
  58% { opacity: 0; animation-timing-function: steps(1, end); }
  61% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@keyframes la-flashlight-off-eye {
  0%, 35% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: none; animation-timing-function: linear; }
  45% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47% { transform: scaleY(.12); animation-timing-function: linear; }
  49% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-flashlight-off .la-flashlight-off__torch, .la-flashlight-off .la-flashlight-off__part, .la-flashlight-off .la-flashlight-off__fx-whole, .la-flashlight-off .la-flashlight-off__slash, .la-flashlight-off .la-flashlight-off__fx-beam, .la-flashlight-off .la-flashlight-off__eye { animation: none !important; } }
`

export function FlashlightOffIcon({ size = 24, animate, className, ...props }: FlashlightOffIconProps) {
  const id = `la-flashlight-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-flashlight-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-eyes`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-flashlight-off__eyes" fill="#000" stroke="none">
            <ellipse className="la-flashlight-off__eye" cx="15.5" cy="6.6" rx="1.5" ry="2.1" />
            <ellipse className="la-flashlight-off__eye" cx="19.9" cy="6.6" rx="1.5" ry="2.1" />
          </g>
        </mask>
      </defs>
      <g className="la-flashlight-off__torch">
        <path className="la-flashlight-off__part" d="M11.652 6H18" />
        <path d="M12 13v1" />
        <path className="la-flashlight-off__part" d="M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V6" />
        <path className="la-flashlight-off__part" d="M7.649 2H17a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8a4 4 0 0 0-.55 1.007" />
        <path className="la-flashlight-off__fx-whole" d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1zM6 6h12" />
      </g>
      <path className="la-flashlight-off__slash" pathLength={1} d="m2 2 20 20" />
      <path className="la-flashlight-off__fx-beam" fill="currentColor" mask={`url(#${id}-eyes)`} d="M10.7 8.9 12.3 2H22V11.7L15.1 13.3z" />
    </svg>
  )
}

export default FlashlightOffIcon
