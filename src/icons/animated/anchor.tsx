import type { SVGProps } from 'react'

export interface AnchorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Let go: the anchor is hauled up on its chain, hangs there, and is dropped; it bites into the seabed with a thud and
// the sand is thrown up on both sides of its flukes.
const css = `
.la-anchor { overflow: visible; }
.la-anchor .la-anchor__fx-sand-l, .la-anchor .la-anchor__fx-sand-r { transform-box: fill-box; transform-origin: 50% 100%; }
.la-anchor .la-anchor__fx-chain { transform-box: view-box; transform-origin: 12px 3px; }
.la-anchor .la-anchor__fx-chain, .la-anchor .la-anchor__fx-sand-l, .la-anchor .la-anchor__fx-sand-r { opacity: 0; }
.la-anchor:hover .la-anchor__anchor, .la-anchor.la-on .la-anchor__anchor { animation: la-anchor-drop 1.15s both; }
.la-anchor:hover .la-anchor__fx-chain, .la-anchor.la-on .la-anchor__fx-chain { animation: la-anchor-chain 1.15s both; }
.la-anchor:hover .la-anchor__fx-sand-l, .la-anchor.la-on .la-anchor__fx-sand-l { animation: la-anchor-sand-l 1.15s both; }
.la-anchor:hover .la-anchor__fx-sand-r, .la-anchor.la-on .la-anchor__fx-sand-r { animation: la-anchor-sand-r 1.15s both; }
@keyframes la-anchor-drop {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 38% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  56%, 60% { transform: translateY(1px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-anchor-chain {
  0%, 3% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  24%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-anchor-sand-l {
  0%, 54.9% { opacity: 0; transform: translate(2px, 1px) scale(.7); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: translate(2px, 1px) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 74% { opacity: 1; transform: translate(-.4px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  95%, 100% { opacity: 1; transform: translate(.4px, .6px) scale(0); }
}
@keyframes la-anchor-sand-r {
  0%, 54.9% { opacity: 0; transform: translate(-2px, 1px) scale(.7); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: translate(-2px, 1px) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 74% { opacity: 1; transform: translate(.4px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  95%, 100% { opacity: 1; transform: translate(-.4px, .6px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-anchor .la-anchor__anchor, .la-anchor .la-anchor__fx-chain, .la-anchor .la-anchor__fx-sand-l, .la-anchor .la-anchor__fx-sand-r { animation: none !important; } }
`

export function AnchorIcon({ size = 24, animate, className, ...props }: AnchorIconProps) {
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
      className={`la-anchor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-anchor__anchor">
        <path className="la-anchor__fx-chain" d="M13.6-3.2v2.1a1.6 1.6 0 0 1-3.2 0v-2.1a1.6 1.6 0 0 1 3.2 0z" />
        <path d="M12 6v16" />
        <path d="m19 13 2-1a9 9 0 0 1-18 0l2 1" />
        <path d="M9 11h6" />
        <circle cx="12" cy="4" r="2" />
      </g>
      <path className="la-anchor__fx-sand-l" d="M1.8 21.4c.2-1.4 1.4-2 2.6-1.4M5.6 22.6h.01" />
      <path className="la-anchor__fx-sand-r" d="M22.2 21.4c-.2-1.4-1.4-2-2.6-1.4M18.4 22.6h.01" />
    </svg>
  )
}

export default AnchorIcon
