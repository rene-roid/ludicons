import type { SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The banana-peel gag: it flinches, is stomped flat, squirts out from under the foot spinning a full turn
// like a slipped peel, skids, and lands with a squash.
const css = `
.la-banana .la-banana__squash { transform-box: view-box; transform-origin: 12px 22px; }
.la-banana .la-banana__spin { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-banana:hover .la-banana__squash, .la-banana.la-on .la-banana__squash { animation: la-banana-stomp 1.2s both; }
.la-banana:hover .la-banana__spin, .la-banana.la-on .la-banana__spin { animation: la-banana-slip 1.2s both; }
@keyframes la-banana-stomp {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: scale(.98, 1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 20% { transform: scale(1.04, .72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: scale(.96, 1.04); animation-timing-function: ease-in-out; }
  36%, 74% { transform: none; animation-timing-function: ease-out; }
  78% { transform: scale(1.03, .9); animation-timing-function: ease-in-out; }
  85% { transform: scale(.99, 1.03); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-banana-slip {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.25, .8, .4, 1); }
  28% { transform: translate(-1px, -.5px) rotate(-70deg) scale(.78); animation-timing-function: linear; }
  52% { transform: translate(.6px, 0) rotate(-260deg) scale(.78); animation-timing-function: ease-out; }
  64% { transform: translate(.3px, 0) rotate(-335deg) scale(.82); animation-timing-function: ease-in-out; }
  72% { transform: rotate(-368deg) scale(.9); animation-timing-function: ease-in-out; }
  78% { transform: rotate(-357deg); animation-timing-function: ease-in-out; }
  85% { transform: rotate(-361deg); animation-timing-function: ease-in-out; }
  91% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banana .la-banana__squash, .la-banana .la-banana__spin { animation: none !important; } }
`

export function BananaIcon({ size = 24, animate, className, ...props }: BananaIconProps) {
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
      className={`la-banana${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banana__squash">
        <g className="la-banana__spin">
          <path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" />
          <path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
        </g>
      </g>
    </svg>
  )
}

export default BananaIcon
