import { type SVGProps, useId } from 'react'

export interface BugOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No more bugs: the slash pulls back up into its corner and the bug heals whole. The feelers perk up and the coat
// goes on, black with white spots: it is a ladybird. It starts to scurry like bug, but the slash comes back down
// mid-stride and cuts it clean in two; it stops dead, legs in the air, and the coat fades out of it from the tail
// up.
const css = `
.la-bug-off .la-bug-off__fx-low, .la-bug-off .la-bug-off__fx-mid, .la-bug-off .la-bug-off__fx-head, .la-bug-off .la-bug-off__fx-coat { opacity: 0; }
.la-bug-off .la-bug-off__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-off .la-bug-off__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-off .la-bug-off__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-off .la-bug-off__r2 { transform-box: view-box; transform-origin: 18px 13px; }
.la-bug-off .la-bug-off__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-off .la-bug-off__r3 { transform-box: view-box; transform-origin: 17.19px 17px; }
.la-bug-off .la-bug-off__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-off .la-bug-off__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-off .la-bug-off__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-off:hover .la-bug-off__thud, .la-bug-off.la-on .la-bug-off__thud { animation: la-bug-off-thud 1.2s both; }
.la-bug-off:hover .la-bug-off__l1, .la-bug-off.la-on .la-bug-off__l1 { animation: la-bug-off-l1 1.2s both; }
.la-bug-off:hover .la-bug-off__r1, .la-bug-off.la-on .la-bug-off__r1 { animation: la-bug-off-l1 1.2s both; }
.la-bug-off:hover .la-bug-off__l2, .la-bug-off.la-on .la-bug-off__l2 { animation: la-bug-off-l2 1.2s both; }
.la-bug-off:hover .la-bug-off__r2, .la-bug-off.la-on .la-bug-off__r2 { animation: la-bug-off-l2 1.2s both; }
.la-bug-off:hover .la-bug-off__l3, .la-bug-off.la-on .la-bug-off__l3 { animation: la-bug-off-l3 1.2s both; }
.la-bug-off:hover .la-bug-off__r3, .la-bug-off.la-on .la-bug-off__r3 { animation: la-bug-off-l3 1.2s both; }
.la-bug-off:hover .la-bug-off__ant-l, .la-bug-off.la-on .la-bug-off__ant-l { animation: la-bug-off-ant-l 1.2s both; }
.la-bug-off:hover .la-bug-off__ant-r, .la-bug-off.la-on .la-bug-off__ant-r { animation: la-bug-off-ant-r 1.2s both; }
.la-bug-off:hover .la-bug-off__body, .la-bug-off.la-on .la-bug-off__body { animation: la-bug-off-body 1.2s both; }
.la-bug-off:hover .la-bug-off__fx-coat, .la-bug-off.la-on .la-bug-off__fx-coat { animation: la-bug-off-coat 1.2s both; }
.la-bug-off:hover .la-bug-off__shade, .la-bug-off.la-on .la-bug-off__shade { animation: la-bug-off-shade 1.2s both; }
.la-bug-off:hover .la-bug-off__slash, .la-bug-off.la-on .la-bug-off__slash { animation: la-bug-off-slash 1.2s both; }
.la-bug-off:hover .la-bug-off__gap, .la-bug-off.la-on .la-bug-off__gap { animation: la-bug-off-gap 1.2s both; }
.la-bug-off:hover .la-bug-off__cut-low, .la-bug-off.la-on .la-bug-off__cut-low { animation: la-bug-off-cut-low 1.2s both; }
.la-bug-off:hover .la-bug-off__fx-low, .la-bug-off.la-on .la-bug-off__fx-low { animation: la-bug-off-low 1.2s both; }
.la-bug-off:hover .la-bug-off__cut-mid, .la-bug-off.la-on .la-bug-off__cut-mid { animation: la-bug-off-cut-mid 1.2s both; }
.la-bug-off:hover .la-bug-off__fx-mid, .la-bug-off.la-on .la-bug-off__fx-mid { animation: la-bug-off-mid 1.2s both; }
.la-bug-off:hover .la-bug-off__cut-head, .la-bug-off.la-on .la-bug-off__cut-head { animation: la-bug-off-cut-head 1.2s both; }
.la-bug-off:hover .la-bug-off__fx-head, .la-bug-off.la-on .la-bug-off__fx-head { animation: la-bug-off-head 1.2s both; }
@keyframes la-bug-off-thud {
  0%, 45.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.67%, 100% { transform: none; }
}
@keyframes la-bug-off-l1 {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-32deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 66% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-off-l2 {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-19deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 66% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-off-l3 {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-21deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 66% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-off-ant-l {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 66% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-off-ant-r {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 66% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-bug-off-body {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39%, 100% { transform: none; }
}
@keyframes la-bug-off-coat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 0; }
}
@keyframes la-bug-off-shade {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.33%, 12.5% { transform: translateY(-16px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  25%, 71.67% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  86.67% { transform: translateY(-16px); animation-timing-function: steps(1, end); }
  86.92%, 100% { transform: none; }
}
@keyframes la-bug-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  37.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.83%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bug-off-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42.92%, 100% { opacity: 1; }
}
@keyframes la-bug-off-cut-low {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.17% { opacity: 0; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 1; }
}
@keyframes la-bug-off-low {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; }
}
@keyframes la-bug-off-cut-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.25% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  18.33% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-bug-off-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.25% { opacity: 1; animation-timing-function: steps(1, end); }
  18.33%, 100% { opacity: 0; }
}
@keyframes la-bug-off-cut-head {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.67% { opacity: 0; animation-timing-function: steps(1, end); }
  41.67%, 100% { opacity: 1; }
}
@keyframes la-bug-off-head {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.67% { opacity: 1; animation-timing-function: steps(1, end); }
  41.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-off .la-bug-off__thud, .la-bug-off .la-bug-off__l1, .la-bug-off .la-bug-off__r1, .la-bug-off .la-bug-off__l2, .la-bug-off .la-bug-off__r2, .la-bug-off .la-bug-off__l3, .la-bug-off .la-bug-off__r3, .la-bug-off .la-bug-off__ant-l, .la-bug-off .la-bug-off__ant-r, .la-bug-off .la-bug-off__body, .la-bug-off .la-bug-off__fx-coat, .la-bug-off .la-bug-off__shade, .la-bug-off .la-bug-off__slash, .la-bug-off .la-bug-off__gap, .la-bug-off .la-bug-off__cut-low, .la-bug-off .la-bug-off__fx-low, .la-bug-off .la-bug-off__cut-mid, .la-bug-off .la-bug-off__fx-mid, .la-bug-off .la-bug-off__cut-head, .la-bug-off .la-bug-off__fx-head { animation: none !important; } }
`

export function BugOffIcon({ size = 24, animate, className, ...props }: BugOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const downId = `la-bug-off-down-${uid}`
  const spotsId = `la-bug-off-spots-${uid}`
  const gapCutId = `la-bug-off-gap-cut-${uid}`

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
      className={`la-bug-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={downId}>
          <path className="la-bug-off__shade" d="M2 5h20v16.5H2z" />
        </clipPath>
        <mask id={spotsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.2" d="M12 9.5V22" />
          <path fill="#000" stroke="none" d="M7.6 11.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M13.8 11.9a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M8.2 15.8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0M13.4 15.8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
        </mask>
        <mask id={gapCutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-bug-off__gap" stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-bug-off__thud">
        <g className="la-bug-off__body">
          <g className="la-bug-off__cut-low">
            <path d="M12.656 7H14a4 4 0 0 1 4 4v1.344" />
            <path d="M17.123 17.123A6 6 0 0 1 6 14v-3a4 4 0 0 1 1.72-3.287" />
          </g>
          <path className="la-bug-off__fx-low" d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
          <path className="la-bug-off__cut-mid" d="M12 20v-8" />
          <path className="la-bug-off__fx-mid" d="M12 20v-9" />
          <path className="la-bug-off__cut-head" d="M9.712 4.06A3 3 0 0 1 15 6v1.13" />
          <path className="la-bug-off__fx-head" d="M9 7.13V6a3 3 0 1 1 6 0v1.13" />
          <g mask={`url(#${gapCutId})`}>
            <g clipPath={`url(#${downId})`}>
              <path className="la-bug-off__fx-coat" mask={`url(#${spotsId})`} fill="currentColor" stroke="none" d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z" />
            </g>
          </g>
          <path className="la-bug-off__ant-l" d="m8 2 1.88 1.88" />
          <path className="la-bug-off__ant-r" d="M14.12 3.88 16 2" />
          <path className="la-bug-off__l1" d="M3 5a4 4 0 0 0 3.55 3.97" />
          <path className="la-bug-off__r1" d="M21 5a4 4 0 0 1-3.55 3.97" />
          <path className="la-bug-off__l2" d="M6 13H2" />
          <g className="la-bug-off__r2">
            <path className="la-bug-off__cut-low" d="M22 13h-3.344" />
            <path className="la-bug-off__fx-low" d="M22 13h-4" />
          </g>
          <path className="la-bug-off__l3" d="M3 21a4 4 0 0 1 3.81-4" />
          <g className="la-bug-off__r3">
            <path className="la-bug-off__fx-low" d="M21 21a4 4 0 0 0-3.81-4" />
          </g>
        </g>
        <path className="la-bug-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BugOffIcon
