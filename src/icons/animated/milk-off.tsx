import { useId, type SVGProps } from 'react'

export interface MilkOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No milk: the slash pulls back and the bottle heals; milk is poured in and rises to the shoulders, but the slash
// cuts back down, stops the pour dead and the milk drains away.
const css = `
.la-milk-off { overflow: visible; }
.la-milk-off .la-milk-off__fx-bottle { opacity: 0; }
.la-milk-off .la-milk-off__fx-milk { opacity: 0; }
.la-milk-off .la-milk-off__fx-stream { opacity: 0; }
.la-milk-off .la-milk-off__fx-halo { opacity: 0; }
.la-milk-off:hover .la-milk-off__sign, .la-milk-off.la-on .la-milk-off__sign { animation: la-milk-off-sign 1.15s both; }
.la-milk-off:hover .la-milk-off__cut, .la-milk-off.la-on .la-milk-off__cut { animation: la-milk-off-cut 1.15s both; }
.la-milk-off:hover .la-milk-off__fx-bottle, .la-milk-off.la-on .la-milk-off__fx-bottle { animation: la-milk-off-bottle 1.15s both; }
.la-milk-off:hover .la-milk-off__fx-bottle-line, .la-milk-off.la-on .la-milk-off__fx-bottle-line { animation: la-milk-off-bottle-line 1.15s both; }
.la-milk-off:hover .la-milk-off__fx-milk, .la-milk-off.la-on .la-milk-off__fx-milk { animation: la-milk-off-milk 1.15s both; }
.la-milk-off:hover .la-milk-off__fx-stream, .la-milk-off.la-on .la-milk-off__fx-stream { animation: la-milk-off-stream 1.15s both; }
.la-milk-off:hover .la-milk-off__fx-halo, .la-milk-off.la-on .la-milk-off__fx-halo { animation: la-milk-off-halo 1.15s both; }
.la-milk-off:hover .la-milk-off__slash, .la-milk-off.la-on .la-milk-off__slash { animation: la-milk-off-slash 1.15s both; }
@keyframes la-milk-off-sign {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  70% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-milk-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 1; }
}
@keyframes la-milk-off-bottle {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; }
}
@keyframes la-milk-off-bottle-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  24% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-milk-off-milk {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: translateY(8px); animation-timing-function: linear; }
  24% { opacity: 1; transform: none; animation-timing-function: linear; }
  44% { opacity: 1; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  63% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  78% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-milk-off-stream {
  0% { opacity: 0; stroke-dasharray: 2 40; animation-timing-function: steps(1, end); }
  11% { opacity: 1; stroke-dasharray: 2 40; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  18% { opacity: 1; stroke-dasharray: 23 40; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; stroke-dasharray: 23 40; }
}
@keyframes la-milk-off-halo {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51% { opacity: 1; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; }
}
@keyframes la-milk-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  9%, 48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-milk-off .la-milk-off__sign, .la-milk-off .la-milk-off__cut, .la-milk-off .la-milk-off__fx-bottle, .la-milk-off .la-milk-off__fx-bottle-line, .la-milk-off .la-milk-off__fx-milk, .la-milk-off .la-milk-off__fx-stream, .la-milk-off .la-milk-off__fx-halo, .la-milk-off .la-milk-off__slash { animation: none !important; } }
`

export function MilkOffIcon({ size = 24, animate, className, ...props }: MilkOffIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const glass = `la-milk-off-glass-${id}`
  const cutline = `la-milk-off-cutline-${id}`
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
      className={`la-milk-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={glass}>
          <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2z" />
        </clipPath>
        <mask id={cutline} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-milk-off__fx-halo" stroke="#000" strokeWidth={5} d="M2 2l20 20" />
        </mask>
      </defs>
      <g className="la-milk-off__sign">
        <g mask={`url(#${cutline})`}>
          <g clipPath={`url(#${glass})`}>
            <path className="la-milk-off__fx-milk" fill="currentColor" d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0v18H7z" />
          </g>
        </g>
        <path className="la-milk-off__fx-stream" d="M12-3v23" />
        <path d="M8 2h8" />
        <g className="la-milk-off__cut">
          <path d="M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" />
          <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 3.435.435" />
        </g>
        {/* the whole, uncut bottle */}
        <g className="la-milk-off__fx-bottle">
          <path className="la-milk-off__fx-bottle-glass" d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" />
          <path className="la-milk-off__fx-bottle-line" d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
        </g>
        <line className="la-milk-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
    </svg>
  )
}

export default MilkOffIcon
