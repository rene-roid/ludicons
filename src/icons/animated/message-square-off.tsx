import { type SVGProps, useId } from 'react'

export interface MessageSquareOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash draws back, the gaps in the outline close and two lines are written, one after the other; then
// the slash comes down through them, wiping them away as it goes and opening the gaps again. The gaps have their
// own fillers, which grow out of the line that is really there.
const css = `
.la-message-square-off .la-message-square-off__fx-one { transform-box: view-box; transform-origin: 7px 9px; }
.la-message-square-off .la-message-square-off__fx-two { transform-box: view-box; transform-origin: 7px 13px; }
.la-message-square-off .la-message-square-off__fx-gap-1, .la-message-square-off .la-message-square-off__fx-gap-2, .la-message-square-off .la-message-square-off__fx-one, .la-message-square-off .la-message-square-off__fx-two { opacity: 0; }
.la-message-square-off:hover .la-message-square-off__slash, .la-message-square-off.la-on .la-message-square-off__slash { animation: la-message-square-off-slash 0.96s both; }
.la-message-square-off:hover .la-message-square-off__fx-gap-1, .la-message-square-off.la-on .la-message-square-off__fx-gap-1 { animation: la-message-square-off-gap-1 0.96s both; }
.la-message-square-off:hover .la-message-square-off__fx-gap-2, .la-message-square-off.la-on .la-message-square-off__fx-gap-2 { animation: la-message-square-off-gap-2 0.96s both; }
.la-message-square-off:hover .la-message-square-off__fx-one, .la-message-square-off.la-on .la-message-square-off__fx-one { animation: la-message-square-off-one 0.96s both; }
.la-message-square-off:hover .la-message-square-off__fx-two, .la-message-square-off.la-on .la-message-square-off__fx-two { animation: la-message-square-off-two 0.96s both; }
.la-message-square-off:hover .la-message-square-off__wipe, .la-message-square-off.la-on .la-message-square-off__wipe { animation: la-message-square-off-wipe 0.96s both; }
@keyframes la-message-square-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  21.98% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  64.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  93.75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  15.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  82.4%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-message-square-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  3.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  79.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  92.81%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-message-square-off-one {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  36.46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-square-off-two {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  47.92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-square-off-wipe {
  0% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  91% { transform: translate(17px, 17px); animation-timing-function: steps(1, end); }
  91.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-off .la-message-square-off__slash, .la-message-square-off .la-message-square-off__fx-gap-1, .la-message-square-off .la-message-square-off__fx-gap-2, .la-message-square-off .la-message-square-off__fx-one, .la-message-square-off .la-message-square-off__fx-two, .la-message-square-off .la-message-square-off__wipe { animation: none !important; } }
`

export function MessageSquareOffIcon({ size = 24, animate, className, ...props }: MessageSquareOffIconProps) {
  const id = `la-message-square-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-message-square-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-said`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-message-square-off__wipe" fill="#fff" stroke="none" d="M14 -10 48 24 24 48 -10 14z" />
        </mask>
      </defs>
      <path d="M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826" />
      <path d="M8.656 3H20a2 2 0 0 1 2 2v11.344" />
      <path className="la-message-square-off__fx-gap-1" pathLength={1} d="M3.184 3.174A2 2 0 0 1 4 3h4.656" />
      <path className="la-message-square-off__fx-gap-2" pathLength={1} d="M19 19h1a2 2 0 0 0 2-2v-.656" />
      <g mask={`url(#${id}-said)`}>
        <path className="la-message-square-off__fx-one" d="M7 9h10" />
        <path className="la-message-square-off__fx-two" d="M7 13h6" />
      </g>
      <path className="la-message-square-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default MessageSquareOffIcon
