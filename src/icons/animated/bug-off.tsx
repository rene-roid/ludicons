import type { SVGProps } from 'react'

export interface BugOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Debugging off: the slash pulls back up into its corner and the bug heals whole as it clears it (__fx copies give
// back the body, the middle line, the head and the two right legs); the bug starts to scurry like bug, but the slash
// slices back down mid-stride and it stops dead, cut again (the back right leg is gone): the blow knocks the whole
// sign down along the slash and holds it there a beat before it lets go.
const css = `
.la-bug-off__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-bug-off__l1 { transform-box: view-box; transform-origin: 6.55px 8.97px; }
.la-bug-off__r1 { transform-box: view-box; transform-origin: 17.45px 8.97px; }
.la-bug-off__l2 { transform-box: view-box; transform-origin: 6px 13px; }
.la-bug-off__r2 { transform-box: view-box; transform-origin: 18px 13px; }
.la-bug-off__l3 { transform-box: view-box; transform-origin: 6.81px 17px; }
.la-bug-off__r3 { transform-box: view-box; transform-origin: 17.19px 17px; }
.la-bug-off__ant-l { transform-box: view-box; transform-origin: 9.88px 3.88px; }
.la-bug-off__ant-r { transform-box: view-box; transform-origin: 14.12px 3.88px; }
.la-bug-off__fx-low, .la-bug-off__fx-mid, .la-bug-off__fx-head { opacity: 0; }
.la-bug-off:hover .la-bug-off__thud, .la-bug-off.la-on .la-bug-off__thud { animation: la-bug-off-thud 1.2s both; }
.la-bug-off:hover .la-bug-off__body, .la-bug-off.la-on .la-bug-off__body { animation: la-bug-off-waddle 1.2s both; }
.la-bug-off:hover .la-bug-off__l1, .la-bug-off.la-on .la-bug-off__l1,
.la-bug-off:hover .la-bug-off__r1, .la-bug-off.la-on .la-bug-off__r1 { animation: la-bug-off-fwd 1.2s both; }
.la-bug-off:hover .la-bug-off__l2, .la-bug-off.la-on .la-bug-off__l2,
.la-bug-off:hover .la-bug-off__r2, .la-bug-off.la-on .la-bug-off__r2 { animation: la-bug-off-back 1.2s both; }
.la-bug-off:hover .la-bug-off__ant-l, .la-bug-off.la-on .la-bug-off__ant-l { animation: la-bug-off-feel-l 1.2s both; }
.la-bug-off:hover .la-bug-off__ant-r, .la-bug-off.la-on .la-bug-off__ant-r { animation: la-bug-off-feel-r 1.2s both; }
.la-bug-off:hover .la-bug-off__slash, .la-bug-off.la-on .la-bug-off__slash { animation: la-bug-off-slash 1.2s both; }
.la-bug-off:hover .la-bug-off__cut-low, .la-bug-off.la-on .la-bug-off__cut-low { animation: la-bug-off-cut-low 1.2s steps(1, end) both; }
.la-bug-off:hover .la-bug-off__fx-low, .la-bug-off.la-on .la-bug-off__fx-low { animation: la-bug-off-heal-low 1.2s steps(1, end) both; }
.la-bug-off:hover .la-bug-off__cut-mid, .la-bug-off.la-on .la-bug-off__cut-mid { animation: la-bug-off-cut-mid 1.2s steps(1, end) both; }
.la-bug-off:hover .la-bug-off__fx-mid, .la-bug-off.la-on .la-bug-off__fx-mid { animation: la-bug-off-heal-mid 1.2s steps(1, end) both; }
.la-bug-off:hover .la-bug-off__cut-head, .la-bug-off.la-on .la-bug-off__cut-head { animation: la-bug-off-cut-head 1.2s steps(1, end) both; }
.la-bug-off:hover .la-bug-off__fx-head, .la-bug-off.la-on .la-bug-off__fx-head { animation: la-bug-off-heal-head 1.2s steps(1, end) both; }
@keyframes la-bug-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bug-off-cut-low { 0% { opacity: 1; } 6% { opacity: 0; } 44.6%, 100% { opacity: 1; } }
@keyframes la-bug-off-heal-low { 0% { opacity: 0; } 6% { opacity: 1; } 44.6%, 100% { opacity: 0; } }
@keyframes la-bug-off-cut-mid { 0% { opacity: 1; } 9% { opacity: 0; } 42.6%, 100% { opacity: 1; } }
@keyframes la-bug-off-heal-mid { 0% { opacity: 0; } 9% { opacity: 1; } 42.6%, 100% { opacity: 0; } }
@keyframes la-bug-off-cut-head { 0% { opacity: 1; } 11% { opacity: 0; } 40.6%, 100% { opacity: 1; } }
@keyframes la-bug-off-heal-head { 0% { opacity: 0; } 11% { opacity: 1; } 40.6%, 100% { opacity: 0; } }
.la-bug-off:hover .la-bug-off__l3, .la-bug-off.la-on .la-bug-off__l3 { animation: la-bug-off-fwd-hind 1.2s both; }
.la-bug-off:hover .la-bug-off__r3, .la-bug-off.la-on .la-bug-off__r3 { animation: la-bug-off-fwd-hind 1.2s both; }
@keyframes la-bug-off-fwd {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-32deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 64% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bug-off-fwd-hind {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-21deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 64% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bug-off-back {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(-19deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.45, 0, 1, 1); }
  46%, 64% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bug-off-waddle {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39%, 100% { transform: none; }
}
@keyframes la-bug-off-feel-l {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  28% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  37% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 64% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bug-off-feel-r {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  28% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  37% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 64% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-bug-off-thud {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 62% { transform: translate(.7px, .7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bug-off .la-bug-off__thud, .la-bug-off .la-bug-off__body, .la-bug-off .la-bug-off__l1, .la-bug-off .la-bug-off__l2, .la-bug-off .la-bug-off__l3, .la-bug-off .la-bug-off__r1, .la-bug-off .la-bug-off__r2, .la-bug-off .la-bug-off__r3, .la-bug-off .la-bug-off__ant-l, .la-bug-off .la-bug-off__ant-r, .la-bug-off .la-bug-off__slash, .la-bug-off .la-bug-off__cut-low, .la-bug-off .la-bug-off__fx-low, .la-bug-off .la-bug-off__cut-mid, .la-bug-off .la-bug-off__fx-mid, .la-bug-off .la-bug-off__cut-head, .la-bug-off .la-bug-off__fx-head { animation: none !important; } }
`

export function BugOffIcon({ size = 24, animate, className, ...props }: BugOffIconProps) {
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
