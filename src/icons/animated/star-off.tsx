import { useId, type SVGProps } from 'react'

export interface StarOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of favour: the slash pulls out and the star heals whole, tips back and springs up shining; the slash strikes
// through it again and splits the light, which draws away from the cut on both sides until the star is dark.
const css = `
.la-star-off .la-star-off__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-star-off .la-star-off__fx-lit { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-star-off .la-star-off__fx-patch-a { opacity: 0; }
.la-star-off .la-star-off__fx-patch-b { opacity: 0; }
.la-star-off:hover .la-star-off__knock, .la-star-off.la-on .la-star-off__knock { animation: la-star-off-knock 1.15s both; }
.la-star-off:hover .la-star-off__star, .la-star-off.la-on .la-star-off__star { animation: la-star-off-star 1.15s both; }
.la-star-off:hover .la-star-off__fx-lit, .la-star-off.la-on .la-star-off__fx-lit { animation: la-star-off-lit 1.15s both; }
.la-star-off:hover .la-star-off__fx-patch-a, .la-star-off.la-on .la-star-off__fx-patch-a { animation: la-star-off-patch-a 1.15s both; }
.la-star-off:hover .la-star-off__fx-patch-b, .la-star-off.la-on .la-star-off__fx-patch-b { animation: la-star-off-patch-b 1.15s both; }
.la-star-off:hover .la-star-off__slash, .la-star-off.la-on .la-star-off__slash { animation: la-star-off-slash 1.15s both; }
.la-star-off:hover .la-star-off__cut, .la-star-off.la-on .la-star-off__cut { animation: la-star-off-cut 1.15s both; }
@keyframes la-star-off-knock {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 70% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-star-off-star {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 27% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@keyframes la-star-off-lit {
  0%, 27% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  41%, 80% { transform: none; animation-timing-function: steps(1, end); }
  80.5%, 100% { transform: scale(0); }
}
@keyframes la-star-off-patch-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; }
}
@keyframes la-star-off-patch-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  55.5%, 100% { opacity: 0; }
}
@keyframes la-star-off-slash {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14%, 50% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-star-off-cut {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; stroke-width: 5px; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14%, 50% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.1; stroke-width: 5px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 58% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; stroke-width: 5px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; stroke-width: 26px; animation-timing-function: steps(1, end); }
  81%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; stroke-width: 5px; }
}
@media (prefers-reduced-motion: reduce) { .la-star-off .la-star-off__knock, .la-star-off .la-star-off__star, .la-star-off .la-star-off__fx-lit, .la-star-off .la-star-off__fx-patch-a, .la-star-off .la-star-off__fx-patch-b, .la-star-off .la-star-off__slash, .la-star-off .la-star-off__cut { animation: none !important; } }
`

export function StarOffIcon({ size = 24, animate, className, ...props }: StarOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-star-off-mask-${uid}`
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
      className={`la-star-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-star-off__cut" pathLength={1} stroke="#000" strokeWidth={5} d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-star-off__knock">
        <g mask={`url(#${maskId})`}>
          <path className="la-star-off__fx-lit" fill="currentColor" stroke="none" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
        </g>
        <g className="la-star-off__star">
          <path className="la-star-off__fx-patch-a" d="M8.02 8.035a2.12 2.12 0 0 0 1.196-1.061l1.128-2.286" />
          <path className="la-star-off__fx-patch-b" d="m18.603 12.946-.499.486a2.12 2.12 0 0 0-.611 1.878l.452 2.635" />
          <path d="m10.344 4.688 1.181-2.393a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.237 3.152" />
          <path d="m17.945 17.945.43 2.505a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a8 8 0 0 0 .4-.099" />
        </g>
        <path className="la-star-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default StarOffIcon
