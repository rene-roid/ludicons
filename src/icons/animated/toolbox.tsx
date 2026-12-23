import { useId, type SVGProps } from 'react'

export interface ToolboxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fully loaded: the two latches are flicked up, click, click, and a hammer, a wrench and a screwdriver stand up out of
// the box with the lid riding on top of them. They sink back in, the lid claps shut and the latches snap down.
const css = `
.la-toolbox { overflow: visible; }
.la-toolbox .la-toolbox__fx-lid, .la-toolbox .la-toolbox__fx-base, .la-toolbox .la-toolbox__fx-tools { opacity: 0; }
.la-toolbox:hover .la-toolbox__box, .la-toolbox.la-on .la-toolbox__box { animation: la-toolbox-box 1.4s both; }
.la-toolbox:hover .la-toolbox__lid, .la-toolbox.la-on .la-toolbox__lid { animation: la-toolbox-lid 1.4s both; }
.la-toolbox:hover .la-toolbox__whole, .la-toolbox.la-on .la-toolbox__whole { animation: la-toolbox-whole 1.4s both; }
.la-toolbox:hover .la-toolbox__fx-base, .la-toolbox.la-on .la-toolbox__fx-base { animation: la-toolbox-base 1.4s both; }
.la-toolbox:hover .la-toolbox__fx-lid, .la-toolbox.la-on .la-toolbox__fx-lid { animation: la-toolbox-base 1.4s both; }
.la-toolbox:hover .la-toolbox__latch-a, .la-toolbox.la-on .la-toolbox__latch-a { animation: la-toolbox-latch-a 1.4s both; }
.la-toolbox:hover .la-toolbox__latch-b, .la-toolbox.la-on .la-toolbox__latch-b { animation: la-toolbox-latch-b 1.4s both; }
.la-toolbox:hover .la-toolbox__fx-tools, .la-toolbox.la-on .la-toolbox__fx-tools { animation: la-toolbox-tools 1.4s both; }
@keyframes la-toolbox-box {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 66% { transform: translateY(2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-toolbox-lid {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 64% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@keyframes la-toolbox-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  78% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-toolbox-base {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  78% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-toolbox-latch-a {
  0%, 3% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7%, 79% { transform: translateY(-2.4px); stroke-dasharray: .5 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-toolbox-latch-b {
  0%, 9% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 84% { transform: translateY(-2.4px); stroke-dasharray: .5 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-toolbox-tools {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: translateY(9px); }
}
@media (prefers-reduced-motion: reduce) { .la-toolbox .la-toolbox__box, .la-toolbox .la-toolbox__lid, .la-toolbox .la-toolbox__whole, .la-toolbox .la-toolbox__fx-base, .la-toolbox .la-toolbox__fx-lid, .la-toolbox .la-toolbox__latch-a, .la-toolbox .la-toolbox__latch-b, .la-toolbox .la-toolbox__fx-tools { animation: none !important; } }
`

export function ToolboxIcon({ size = 24, animate, className, ...props }: ToolboxIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-toolbox-inside-${uid}`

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
      className={`la-toolbox${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="-8" width="24" height="32">
          <rect y="-8" width="24" height="22" fill="white" />
        </mask>
      </defs>
      <g className="la-toolbox__box">
        {/* the tools inside */}
        <g mask={`url(#${insideId})`}>
          <path className="la-toolbox__fx-tools" fill="currentColor" stroke="none" d="M2.6 7.6h4.8c1.2 0 1.9.7 2.1 1.9.1.4-.2.6-.6.5-.7-.2-1.2-.2-1.8 0v5H4.5v-4.8H2.6a.6.6 0 0 1-.6-.6V8.2a.6.6 0 0 1 .6-.6zM11.6 7.5v1.9a.5.5 0 0 0 .5.5h.6a.5.5 0 0 0 .5-.5V7.5a3.1 3.1 0 0 1 .5 5.6V15h-2.6v-1.9a3.1 3.1 0 0 1 .5-5.6zM18.4 7.6h1.8a1.1 1.1 0 0 1 1.1 1.1v2.2a1.1 1.1 0 0 1-.8 1V15h-2.4v-3.1a1.1 1.1 0 0 1-.8-1V8.7a1.1 1.1 0 0 1 1.1-1.1z" />
        </g>
        <g className="la-toolbox__whole">
          <path d="M17 6a2 2 0 0 1 1.414.586l3 3A2 2 0 0 1 22 11v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 .586-1.414l3-3A2 2 0 0 1 7 6z" />
          <path d="M2 14h20" />
        </g>
        <path className="la-toolbox__fx-base" d="M22 14v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5z" />
        <g className="la-toolbox__lid">
          <path className="la-toolbox__fx-lid" d="M2 14v-3a2 2 0 0 1 .586-1.414l3-3A2 2 0 0 1 7 6h10a2 2 0 0 1 1.414.586l3 3A2 2 0 0 1 22 11v3z" />
          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path className="la-toolbox__latch-b" pathLength={1} d="M16 12v4" />
          <path className="la-toolbox__latch-a" pathLength={1} d="M8 12v4" />
        </g>
      </g>
    </svg>
  )
}

export default ToolboxIcon
