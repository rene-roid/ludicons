import type { SVGProps } from 'react'

export interface DropletOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tap is shut off: the slash pulls back into its top-left end and the drop heals whole behind it; the drop is drawn up to a
// bead, falls and fills out again (droplet's drip), and the slash strikes through it the moment it is full, opening both cuts as
// its tip passes and stopping it dead. A whole drop stands in while the slash is away.
const css = `
.la-droplet-off .la-droplet-off__fx-gap-tl, .la-droplet-off .la-droplet-off__fx-gap-br, .la-droplet-off .la-droplet-off__fx-drop { opacity: 0; }
.la-droplet-off .la-droplet-off__fx-drop { transform-box: view-box; transform-origin: 12px 22px; }
.la-droplet-off:hover .la-droplet-off__left, .la-droplet-off.la-on .la-droplet-off__left { animation: la-droplet-off-hide-1 1.2s steps(1, end) both; }
.la-droplet-off:hover .la-droplet-off__right, .la-droplet-off.la-on .la-droplet-off__right { animation: la-droplet-off-hide-1 1.2s steps(1, end) both; }
.la-droplet-off:hover .la-droplet-off__fx-gap-br, .la-droplet-off.la-on .la-droplet-off__fx-gap-br { animation: la-droplet-off-gap-br 1.2s steps(1, end) both; }
.la-droplet-off:hover .la-droplet-off__fx-gap-tl, .la-droplet-off.la-on .la-droplet-off__fx-gap-tl { animation: la-droplet-off-gap-tl 1.2s steps(1, end) both; }
.la-droplet-off:hover .la-droplet-off__fx-drop, .la-droplet-off.la-on .la-droplet-off__fx-drop { animation: la-droplet-off-whole 1.2s steps(1, end) both, la-droplet-off-drip 1.2s both; }
.la-droplet-off:hover .la-droplet-off__slash, .la-droplet-off.la-on .la-droplet-off__slash { animation: la-droplet-off-slash 1.2s both; }
@keyframes la-droplet-off-hide-1 {
  0% { opacity: 1; }
  14% { opacity: 0; }
  78%, 100% { opacity: 1; }
}
@keyframes la-droplet-off-whole {
  0% { opacity: 0; }
  14% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@keyframes la-droplet-off-gap-br {
  0% { opacity: 0; }
  7% { opacity: 1; }
  14% { opacity: 0; }
  78% { opacity: 1; }
  84.5%, 100% { opacity: 0; }
}
@keyframes la-droplet-off-gap-tl {
  0% { opacity: 0; }
  12% { opacity: 1; }
  14% { opacity: 0; }
  78% { opacity: 1; }
  81%, 100% { opacity: 0; }
}
@keyframes la-droplet-off-drip {
  0%, 14% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  21% { transform: translateY(-6.08px) scale(0.68); stroke-width: 2.94; animation-timing-function: cubic-bezier(.2, .3, .55, 1); }
  28% { transform: translateY(-12.16px) scale(0.36); stroke-width: 5.56; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 44% { transform: translateY(-9.50px) scale(0.5); stroke-width: 4.00; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  54% { transform: scale(0.460, 0.550); stroke-width: 4.00; animation-timing-function: ease-out; }
  59% { transform: scale(0.700, 0.400); stroke-width: 4.00; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  66.2% { transform: scale(.88, .74); stroke-width: 2.50; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  77%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-droplet-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  14%, 77% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.4, .15, .9, .7); }
  86%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-droplet-off .la-droplet-off__left, .la-droplet-off .la-droplet-off__right, .la-droplet-off .la-droplet-off__fx-gap-br, .la-droplet-off .la-droplet-off__fx-gap-tl, .la-droplet-off .la-droplet-off__fx-drop, .la-droplet-off .la-droplet-off__slash { animation: none !important; } }
`

export function DropletOffIcon({ size = 24, animate, className, ...props }: DropletOffIconProps) {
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
      className={`la-droplet-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-droplet-off__right" d="M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586" />
      <path className="la-droplet-off__left" d="M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208" />
      {/* the pieces the slash cut away, back only while it is gone, then the whole drop while it falls */}
      <path className="la-droplet-off__fx-gap-tl" d="M8.795 8.797A10.7 10.7 0 0 0 11.116 5.586" />
      <path className="la-droplet-off__fx-gap-br" d="M18.715 13.186A7 7 0 0 1 18.222 18.208" />
      <path className="la-droplet-off__fx-drop" d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />
      <path className="la-droplet-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default DropletOffIcon
