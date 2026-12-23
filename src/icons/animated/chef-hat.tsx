import { useId, type SVGProps } from 'react'

export interface ChefHatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A fresh toque: the crown sags down onto its band like an empty bag, then two breaths of air puff it back up,
// the second one filling it into its proud full cloud while the pleats pull straight. The crown is the outline
// of a union of circles and the band (white shapes minus black shapes in a mask).
const css = `
.la-chef-hat .la-chef-hat__inner-a-out { transform-box: fill-box; transform-origin: center; }
.la-chef-hat .la-chef-hat__inner-a-in { transform-box: fill-box; transform-origin: center; }
.la-chef-hat .la-chef-hat__inner-b-out { transform-box: fill-box; transform-origin: center; }
.la-chef-hat .la-chef-hat__inner-b-in { transform-box: fill-box; transform-origin: center; }
.la-chef-hat .la-chef-hat__inner-c-out { transform-box: fill-box; transform-origin: center; }
.la-chef-hat .la-chef-hat__inner-c-in { transform-box: fill-box; transform-origin: center; }
.la-chef-hat .la-chef-hat__inner-core { transform-box: view-box; transform-origin: 12px 19px; }
.la-chef-hat .la-chef-hat__fx-hat { opacity: 0; }
.la-chef-hat .la-chef-hat__fx-ink { opacity: 0; }
.la-chef-hat:hover .la-chef-hat__inner-a-out, .la-chef-hat.la-on .la-chef-hat__inner-a-out { animation: la-chef-hat-a-out 1.05s both; }
.la-chef-hat:hover .la-chef-hat__inner-a-in, .la-chef-hat.la-on .la-chef-hat__inner-a-in { animation: la-chef-hat-a-in 1.05s both; }
.la-chef-hat:hover .la-chef-hat__inner-b-out, .la-chef-hat.la-on .la-chef-hat__inner-b-out { animation: la-chef-hat-b-out 1.05s both; }
.la-chef-hat:hover .la-chef-hat__inner-b-in, .la-chef-hat.la-on .la-chef-hat__inner-b-in { animation: la-chef-hat-b-in 1.05s both; }
.la-chef-hat:hover .la-chef-hat__inner-c-out, .la-chef-hat.la-on .la-chef-hat__inner-c-out { animation: la-chef-hat-c-out 1.05s both; }
.la-chef-hat:hover .la-chef-hat__inner-c-in, .la-chef-hat.la-on .la-chef-hat__inner-c-in { animation: la-chef-hat-c-in 1.05s both; }
.la-chef-hat:hover .la-chef-hat__inner-core, .la-chef-hat.la-on .la-chef-hat__inner-core { animation: la-chef-hat-core 1.05s both; }
.la-chef-hat:hover .la-chef-hat__hat, .la-chef-hat.la-on .la-chef-hat__hat { animation: la-chef-hat-hat 1.05s both; }
.la-chef-hat:hover .la-chef-hat__fx-hat, .la-chef-hat.la-on .la-chef-hat__fx-hat { animation: la-chef-hat-fx-hat 1.05s both; }
.la-chef-hat:hover .la-chef-hat__pleats, .la-chef-hat.la-on .la-chef-hat__pleats { animation: la-chef-hat-pleats 1.05s both; }
.la-chef-hat:hover .la-chef-hat__fx-ink, .la-chef-hat.la-on .la-chef-hat__fx-ink { animation: la-chef-hat-ink 1.05s both; }
@keyframes la-chef-hat-a-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20% { transform: translate(0.6px, 5.4px) scale(0.64); animation-timing-function: linear; }
  27% { transform: translate(0.6px, 5.4px) scale(0.64); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(0.2px, 2.8px) scale(0.8); animation-timing-function: linear; }
  50% { transform: translate(0.2px, 2.8px) scale(0.8); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  76% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-a-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20% { transform: translate(0.6px, 5.4px) scale(0.4); animation-timing-function: linear; }
  27% { transform: translate(0.6px, 5.4px) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(0.2px, 2.8px) scale(0.667); animation-timing-function: linear; }
  50% { transform: translate(0.2px, 2.8px) scale(0.667); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  76% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-b-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23% { transform: translate(0px, 6.6px) scale(0.76); animation-timing-function: linear; }
  30% { transform: translate(0px, 6.6px) scale(0.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translate(0px, 3.2px) scale(0.88); animation-timing-function: linear; }
  53% { transform: translate(0px, 3.2px) scale(0.88); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  79% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-b-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23% { transform: translate(0px, 6.6px) scale(0.6); animation-timing-function: linear; }
  30% { transform: translate(0px, 6.6px) scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translate(0px, 3.2px) scale(0.8); animation-timing-function: linear; }
  53% { transform: translate(0px, 3.2px) scale(0.8); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  79% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-c-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20% { transform: translate(-0.6px, 5.4px) scale(0.64); animation-timing-function: linear; }
  27% { transform: translate(-0.6px, 5.4px) scale(0.64); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(-0.2px, 2.8px) scale(0.8); animation-timing-function: linear; }
  50% { transform: translate(-0.2px, 2.8px) scale(0.8); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  76% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-c-in {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20% { transform: translate(-0.6px, 5.4px) scale(0.4); animation-timing-function: linear; }
  27% { transform: translate(-0.6px, 5.4px) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(-0.2px, 2.8px) scale(0.667); animation-timing-function: linear; }
  50% { transform: translate(-0.2px, 2.8px) scale(0.667); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  76% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-core {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20% { transform: scaleY(0.542); animation-timing-function: linear; }
  27% { transform: scaleY(0.542); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: scaleY(0.763); animation-timing-function: linear; }
  50% { transform: scaleY(0.763); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  76% { transform: none; }
  100% { transform: none; }
}
@keyframes la-chef-hat-hat {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-chef-hat-fx-hat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-chef-hat-pleats {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  15% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  53% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-chef-hat-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chef-hat .la-chef-hat__inner-a-out, .la-chef-hat .la-chef-hat__inner-a-in, .la-chef-hat .la-chef-hat__inner-b-out, .la-chef-hat .la-chef-hat__inner-b-in, .la-chef-hat .la-chef-hat__inner-c-out, .la-chef-hat .la-chef-hat__inner-c-in, .la-chef-hat .la-chef-hat__inner-core, .la-chef-hat .la-chef-hat__hat, .la-chef-hat .la-chef-hat__fx-hat, .la-chef-hat .la-chef-hat__pleats, .la-chef-hat .la-chef-hat__fx-ink { animation: none !important; } }
`

export function ChefHatIcon({ size = 24, animate, className, ...props }: ChefHatIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-chef-hat-mask-${uid}`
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
      className={`la-chef-hat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-chef-hat__inner-a-out" cx="7" cy="8" r="5" fill="#fff" stroke="none" />
          <circle className="la-chef-hat__inner-b-out" cx="12" cy="6" r="5" fill="#fff" stroke="none" />
          <circle className="la-chef-hat__inner-c-out" cx="17" cy="8" r="5" fill="#fff" stroke="none" />
          <rect x="5" y="12" width="14" height="10" rx="3" fill="#fff" stroke="none" />
          <rect x="7" y="13" width="10" height="7" rx="1" fill="#000" stroke="none" />
          <rect className="la-chef-hat__inner-core" x="7" y="7.2" width="10" height="11.8" fill="#000" stroke="none" />
          <circle className="la-chef-hat__inner-a-in" cx="7" cy="8" r="3" fill="#000" stroke="none" />
          <circle className="la-chef-hat__inner-b-in" cx="12" cy="6" r="3" fill="#000" stroke="none" />
          <circle className="la-chef-hat__inner-c-in" cx="17" cy="8" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-chef-hat__pleats" pathLength={1} d="M10 11v5" />
      <path className="la-chef-hat__pleats" pathLength={1} d="M14 11v5" />
      <path className="la-chef-hat__hat" d="M6 12.65c0-.457-.316-.844-.727-1.041A4 4 0 0 1 7.52 4.034a1.53 1.53 0 0 0 1.367-.547 4 4 0 0 1 6.225 0 1.53 1.53 0 0 0 1.367.547 4 4 0 0 1 2.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" />
      <path d="M6 16h12" />
      <g className="la-chef-hat__fx-hat">
        <rect className="la-chef-hat__fx-ink" width="24" height="24" fill="currentColor" stroke="none" mask={`url(#${maskId})`} />
      </g>
    </svg>
  )
}

export default ChefHatIcon
