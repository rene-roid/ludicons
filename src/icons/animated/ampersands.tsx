import type { SVGProps } from 'react'

export interface AmpersandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed at a prompt: the pair is backspaced away one by one, the cursor waits and blinks, and then the two are
// typed back in, tap, tap.
const css = `
.la-ampersands .la-ampersands__fx-caret { opacity: 0; }
.la-ampersands:hover .la-ampersands__one, .la-ampersands.la-on .la-ampersands__one { animation: la-ampersands-one 1.2s steps(1, end) both; }
.la-ampersands:hover .la-ampersands__two, .la-ampersands.la-on .la-ampersands__two { animation: la-ampersands-two 1.2s steps(1, end) both; }
.la-ampersands:hover .la-ampersands__fx-caret, .la-ampersands.la-on .la-ampersands__fx-caret { animation: la-ampersands-caret 1.2s steps(1, end) both; }
@keyframes la-ampersands-one {
  0% { opacity: 1; }
  22% { opacity: 0; }
  60% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ampersands-two {
  0% { opacity: 1; }
  10% { opacity: 0; }
  76% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ampersands-caret {
  0% { opacity: 0; transform: none; }
  10% { opacity: 1; transform: translateX(16px); }
  22% { opacity: 1; transform: translateX(4px); }
  35% { opacity: 0; transform: translateX(4px); }
  45% { opacity: 1; transform: translateX(4px); }
  60% { opacity: 1; transform: translateX(16px); }
  76%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ampersands .la-ampersands__one, .la-ampersands .la-ampersands__two, .la-ampersands .la-ampersands__fx-caret { animation: none !important; } }
`

export function AmpersandsIcon({ size = 24, animate, className, ...props }: AmpersandsIconProps) {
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
      className={`la-ampersands${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ampersands__one" d="M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
      <path className="la-ampersands__two" d="M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
      <path className="la-ampersands__fx-caret" d="M0 6v11" />
    </svg>
  )
}

export default AmpersandsIcon
