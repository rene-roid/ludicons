import type { SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The banana-peel gag: it flinches, is stomped flat, squirts out from under the foot spinning a full turn,
// lands with a squash and skids to and fro before it comes to rest.
const css = `
.la-banana .la-banana__squash { transform-box: view-box; transform-origin: 12px 22px; }
.la-banana .la-banana__spin { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-banana:hover .la-banana__squash, .la-banana.la-on .la-banana__squash { animation: la-banana-stomp 1.2s both; }
.la-banana:hover .la-banana__spin, .la-banana.la-on .la-banana__spin { animation: la-banana-slip 1.2s both; }
@keyframes la-banana-stomp {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: scale(.98, 1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 20% { transform: scale(1.03, .82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: scale(.97, 1.03); animation-timing-function: ease-in-out; }
  36%, 52% { transform: none; animation-timing-function: ease-out; }
  57% { transform: scale(1.03, .9); animation-timing-function: ease-in-out; }
  64% { transform: scale(.99, 1.03); animation-timing-function: ease-in-out; }
  71%, 100% { transform: none; }
}

@keyframes la-banana-slip {
  0%, 19% { transform: none; animation-timing-function: ease-out; }
  22% { transform: translate(-.3px, -.1px) rotate(-12deg) scale(.86); animation-timing-function: linear; }
  27% { transform: translate(-.8px, -.4px) rotate(-90deg) scale(.86); animation-timing-function: linear; }
  41% { transform: translate(.4px, -.2px) rotate(-290deg) scale(.86); animation-timing-function: ease-out; }
  52% { transform: translate(1.2px, 0) rotate(-362deg) scale(.95); animation-timing-function: ease-in-out; }
  58% { transform: translate(1.5px, 0) rotate(-358deg); animation-timing-function: ease-in-out; }
  70% { transform: translate(-.5px, 0) rotate(-361deg); animation-timing-function: ease-in-out; }
  80% { transform: translate(.2px, 0) rotate(-360deg); animation-timing-function: ease-in-out; }
  88% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  89%, 100% { transform: none; }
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
