import type { SVGProps } from 'react'

export interface KayakIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody gets in and paddles: a head pops up in the cockpit, the blade on one side goes in solid, pulls back and
// leaves a ring on the water behind it, then the other side does the same, and they hop out again.
const css = `
.la-kayak__paddle, .la-kayak__fx-head { transform-box: view-box; transform-origin: 12px 12px; }
.la-kayak__fx-head, .la-kayak__fx-wet-l, .la-kayak__fx-wet-r, .la-kayak__fx-ring-l, .la-kayak__fx-ring-r { opacity: 0; }
.la-kayak__fx-ring-l, .la-kayak__fx-ring-r { transform-box: fill-box; transform-origin: center; }
.la-kayak:hover .la-kayak__paddle, .la-kayak.la-on .la-kayak__paddle { animation: la-kayak-paddle 1.2s both; }
.la-kayak:hover .la-kayak__fx-head, .la-kayak.la-on .la-kayak__fx-head { animation: la-kayak-head 1.2s both; }
.la-kayak:hover .la-kayak__fx-wet-l, .la-kayak.la-on .la-kayak__fx-wet-l { animation: la-kayak-wet-l 1.2s steps(1, end) both; }
.la-kayak:hover .la-kayak__fx-wet-r, .la-kayak.la-on .la-kayak__fx-wet-r { animation: la-kayak-wet-r 1.2s steps(1, end) both; }
.la-kayak:hover .la-kayak__fx-ring-l, .la-kayak.la-on .la-kayak__fx-ring-l { animation: la-kayak-ring-l 1.2s both; }
.la-kayak:hover .la-kayak__fx-ring-r, .la-kayak.la-on .la-kayak__fx-ring-r { animation: la-kayak-ring-r 1.2s both; }
@keyframes la-kayak-head {
0%, 2.9% { opacity: 0; transform: scale(.4); }
3% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
11%, 84% { opacity: 1; transform: none; animation-timing-function: ease-in; }
91% { opacity: 1; transform: scale(.4); }
91.1%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-kayak-paddle {
0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
16% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
38%, 41% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
64%, 67% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
87%, 100% { transform: none; }
}
@keyframes la-kayak-wet-l {
0% { opacity: 0; }
18% { opacity: 1; }
39%, 100% { opacity: 0; }
}
@keyframes la-kayak-wet-r {
0% { opacity: 0; }
43% { opacity: 1; }
65%, 100% { opacity: 0; }
}
@keyframes la-kayak-ring-l {
0%, 39.9% { opacity: 0; transform: scale(.4); }
40% { opacity: 1; transform: scale(.4); animation-timing-function: ease-out; }
56% { opacity: 1; transform: translate(-0.4px, 1px); stroke-width: 1.6px; }
66% { opacity: 1; transform: translate(-0.6000000000000001px, 1.5px) scale(1.15); stroke-width: .2px; }
66.1%, 100% { opacity: 0; transform: scale(1.15); }
}
@keyframes la-kayak-ring-r {
0%, 65.9% { opacity: 0; transform: scale(.4); }
66% { opacity: 1; transform: scale(.4); animation-timing-function: ease-out; }
82% { opacity: 1; transform: translate(-1px, 0.4px); stroke-width: 1.6px; }
92% { opacity: 1; transform: translate(-1.5px, 0.6000000000000001px) scale(1.15); stroke-width: .2px; }
92.1%, 100% { opacity: 0; transform: scale(1.15); }
}
@media (prefers-reduced-motion: reduce) { .la-kayak .la-kayak__paddle, .la-kayak .la-kayak__fx-head, .la-kayak .la-kayak__fx-wet-l, .la-kayak .la-kayak__fx-wet-r, .la-kayak .la-kayak__fx-ring-l, .la-kayak .la-kayak__fx-ring-r { animation: none !important; } }
`

export function KayakIcon({ size = 24, animate, className, ...props }: KayakIconProps) {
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
      className={`la-kayak${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61" />
      <circle className="la-kayak__fx-ring-l" cx="2.9" cy="12.2" r="1.7" strokeWidth="1.8" />
      <circle className="la-kayak__fx-ring-r" cx="11.8" cy="21.1" r="1.7" strokeWidth="1.8" />
      <g className="la-kayak__paddle">
        <path d="M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z" />
        <path d="m6.707 6.707 10.586 10.586" />
        <path d="M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z" />
        <path className="la-kayak__fx-wet-l" d="M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z" fill="currentColor" />
        <path className="la-kayak__fx-wet-r" d="M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z" fill="currentColor" />
      </g>
      <circle className="la-kayak__fx-head" cx="12" cy="12" r="2.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default KayakIcon
