import { type SVGProps, useId } from 'react'

export interface TrashOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Return to sender: the slash pulls out, the bin heals and flips its lid up as in trash, and a crumpled ball of
// paper is lobbed at it; but the slash strikes, the lid slams, and the paper is batted back where it came from.
const css = `
.la-trash-off { overflow: visible; }
.la-trash-off .la-trash-off__fx-whole { opacity: 0; }
.la-trash-off .la-trash-off__fx-whole-lid { transform-box: view-box; transform-origin: 21px 6px; }
.la-trash-off .la-trash-off__fx-litter { opacity: 0; }
.la-trash-off .la-trash-off__fx-litter-spin { transform-box: view-box; transform-origin: 0px 0px; }
.la-trash-off:hover .la-trash-off__slash, .la-trash-off.la-on .la-trash-off__slash { animation: la-trash-off-slash 1.06s both; }
.la-trash-off:hover .la-trash-off__jolt, .la-trash-off.la-on .la-trash-off__jolt { animation: la-trash-off-jolt 1.06s both; }
.la-trash-off:hover .la-trash-off__fx-whole, .la-trash-off.la-on .la-trash-off__fx-whole { animation: la-trash-off-whole-show 1.06s both; }
.la-trash-off:hover .la-trash-off__cut, .la-trash-off.la-on .la-trash-off__cut { animation: la-trash-off-cut-hide 1.06s both; }
.la-trash-off:hover .la-trash-off__fx-whole-lid, .la-trash-off.la-on .la-trash-off__fx-whole-lid { animation: la-trash-off-lid 1.06s both; }
.la-trash-off:hover .la-trash-off__fx-litter, .la-trash-off.la-on .la-trash-off__fx-litter { animation: la-trash-off-litter-show 1.06s both; }
.la-trash-off:hover .la-trash-off__fx-litter-toss, .la-trash-off.la-on .la-trash-off__fx-litter-toss { animation: la-trash-off-toss 1.06s both; }
.la-trash-off:hover .la-trash-off__fx-litter-arc, .la-trash-off.la-on .la-trash-off__fx-litter-arc { animation: la-trash-off-arc 1.06s both; }
.la-trash-off:hover .la-trash-off__fx-litter-spin, .la-trash-off.la-on .la-trash-off__fx-litter-spin { animation: la-trash-off-spin 1.06s both; }
@keyframes la-trash-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.38% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.47% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  45.28% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.89%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-trash-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  51.89% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.6% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.47%, 100% { transform: none; }
}
@keyframes la-trash-off-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.38% { opacity: 1; animation-timing-function: steps(1, end); }
  51.89%, 100% { opacity: 0; }
}
@keyframes la-trash-off-cut-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.38% { opacity: 0; animation-timing-function: steps(1, end); }
  51.89%, 100% { opacity: 1; }
}
@keyframes la-trash-off-lid {
  0% { transform: none; animation-timing-function: linear; }
  11.32% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.3% { transform: rotate(48deg); animation-timing-function: linear; }
  42.92% { transform: rotate(48deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.89%, 100% { transform: none; }
}
@keyframes la-trash-off-litter-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.26% { opacity: 1; animation-timing-function: steps(1, end); }
  83.02%, 100% { opacity: 0; }
}
@keyframes la-trash-off-toss {
  0% { transform: translate(-4.4px, 13px); animation-timing-function: linear; }
  16.98% { transform: translate(-4.4px, 13px); animation-timing-function: linear; }
  53.77% { transform: translate(2px, 13px); animation-timing-function: linear; }
  83.02%, 100% { transform: translate(-7px, 13px); }
}
@keyframes la-trash-off-arc {
  0% { transform: none; animation-timing-function: linear; }
  16.98% { transform: none; animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  40.57% { transform: translate(0px, -19.5px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  53.77% { transform: translate(0px, -15.6px); animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  61.32% { transform: translate(0px, -18.4px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  83.02%, 100% { transform: translate(0px, 5px); }
}
@keyframes la-trash-off-spin {
  0% { transform: scale(0.3); animation-timing-function: linear; }
  12.26% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.92% { transform: rotate(-20deg); animation-timing-function: linear; }
  53.77% { transform: rotate(190deg); animation-timing-function: linear; }
  74.53% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.02%, 100% { transform: rotate(-40deg) scale(0.3); }
}
@media (prefers-reduced-motion: reduce) { .la-trash-off .la-trash-off__slash, .la-trash-off .la-trash-off__jolt, .la-trash-off .la-trash-off__fx-whole, .la-trash-off .la-trash-off__cut, .la-trash-off .la-trash-off__fx-whole-lid, .la-trash-off .la-trash-off__fx-litter, .la-trash-off .la-trash-off__fx-litter-toss, .la-trash-off .la-trash-off__fx-litter-arc, .la-trash-off .la-trash-off__fx-litter-spin { animation: none !important; } }
`

export function TrashOffIcon({ size = 24, animate, className, ...props }: TrashOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-trash-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-trash-off-crease-${uid}`} maskUnits="userSpaceOnUse" x="-5" y="-5" width="10" height="10">
          <path fill="#fff" stroke="none" d="M-5-5H5V5H-5z" />
          <path stroke="#000" strokeWidth={1} d="M-2-.7-.5-1.3.5.1 2.1-.6M-1.1 1.4.2 1.7 1.2 1.1" />
        </mask>
      </defs>
      <g className="la-trash-off__jolt">
        <g className="la-trash-off__cut">
          <path d="M10 11v6" />
          <path d="M14 17v-3" />
          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-1.576.768" />
          <path d="M19 6v7.344" />
          <path d="M21 6h-9.344" />
          <path d="M3 6h3" />
          <path d="M5 6v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1" />
        </g>
        <g className="la-trash-off__fx-whole">
          <path className="la-trash-off__fx-whole-can" d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6zM10 11v6M14 11v6" />
          <g className="la-trash-off__fx-whole-lid">
            <path className="la-trash-off__fx-whole-top" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </g>
        </g>
        <path className="la-trash-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
      <g className="la-trash-off__fx-litter">
        <g className="la-trash-off__fx-litter-toss">
          <g className="la-trash-off__fx-litter-arc">
            <g className="la-trash-off__fx-litter-spin" mask={`url(#la-trash-off-crease-${uid})`}>
              <path className="la-trash-off__fx-litter-ball" fill="currentColor" strokeWidth={1} d="M-1.9-2.6-.4-3.2 1.3-2.5 2.6-2.4 2.8-.6 3.3.9 1.9 2.2.9 3.2-.9 2.7-2.3 2.6-2.7.9-3.3-.7z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TrashOffIcon
