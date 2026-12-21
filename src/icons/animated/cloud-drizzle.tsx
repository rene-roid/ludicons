import type { SVGProps } from 'react'

export interface CloudDrizzleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It drizzles: in each column the drops fall one place at a steady rain speed, stretching into streaks on the way:
// the top drop falls into the bottom drop's place, the bottom one falls on and fades out, and a new __fx drop
// falls out of the cloud into the top place (it only shows once it is clear of the cloud's outline). The columns go
// one after another, left, middle, right, twice. At the end of each fall every drop is where another one was, so the
// jump back to rest is invisible. The middle column's lower drop sits by the frame edge, so it only sinks .7u.
const css = `
.la-cloud-drizzle .la-cloud-drizzle__top-l, .la-cloud-drizzle .la-cloud-drizzle__top-m, .la-cloud-drizzle .la-cloud-drizzle__top-r, .la-cloud-drizzle .la-cloud-drizzle__bottom-l, .la-cloud-drizzle .la-cloud-drizzle__bottom-m, .la-cloud-drizzle .la-cloud-drizzle__bottom-r, .la-cloud-drizzle .la-cloud-drizzle__fx-new-l, .la-cloud-drizzle .la-cloud-drizzle__fx-new-m, .la-cloud-drizzle .la-cloud-drizzle__fx-new-r { transform-box: fill-box; transform-origin: center; }
.la-cloud-drizzle .la-cloud-drizzle__fx-new-l, .la-cloud-drizzle .la-cloud-drizzle__fx-new-m, .la-cloud-drizzle .la-cloud-drizzle__fx-new-r { opacity: 0; }
.la-cloud-drizzle:hover .la-cloud-drizzle__top-l, .la-cloud-drizzle.la-on .la-cloud-drizzle__top-l { animation: la-cloud-drizzle-fall .55s 0s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__bottom-l, .la-cloud-drizzle.la-on .la-cloud-drizzle__bottom-l { animation: la-cloud-drizzle-leave .55s 0s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__fx-new-l, .la-cloud-drizzle.la-on .la-cloud-drizzle__fx-new-l { animation: la-cloud-drizzle-new .55s 0s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__top-m, .la-cloud-drizzle.la-on .la-cloud-drizzle__top-m { animation: la-cloud-drizzle-fall .55s 0.12s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__bottom-m, .la-cloud-drizzle.la-on .la-cloud-drizzle__bottom-m { animation: la-cloud-drizzle-leave-m .55s 0.12s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__fx-new-m, .la-cloud-drizzle.la-on .la-cloud-drizzle__fx-new-m { animation: la-cloud-drizzle-new .55s 0.12s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__top-r, .la-cloud-drizzle.la-on .la-cloud-drizzle__top-r { animation: la-cloud-drizzle-fall .55s 0.24s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__bottom-r, .la-cloud-drizzle.la-on .la-cloud-drizzle__bottom-r { animation: la-cloud-drizzle-leave .55s 0.24s linear 2 both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__fx-new-r, .la-cloud-drizzle.la-on .la-cloud-drizzle__fx-new-r { animation: la-cloud-drizzle-new .55s 0.24s linear 2 both; }
@keyframes la-cloud-drizzle-fall {
  0% { transform: none; }
  50% { transform: translateY(2.5px) scaleY(1.5); }
  99.9% { transform: translateY(5px); }
  100% { transform: none; }
}
@keyframes la-cloud-drizzle-new {
  0% { opacity: 0; transform: none; }
  20% { opacity: 0; transform: translateY(1px) scaleY(1.2); }
  45% { opacity: 1; }
  50% { opacity: 1; transform: translateY(2.5px) scaleY(1.5); }
  99.9% { opacity: 1; transform: translateY(5px); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-drizzle-leave {
  0% { opacity: 1; transform: none; }
  55% { opacity: 0; transform: translateY(2.2px) scaleY(1.3); }
  99.9% { opacity: 0; transform: translateY(2.2px) scaleY(1.3); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-drizzle-leave-m {
  0% { opacity: 1; transform: none; }
  45% { opacity: 0; transform: translateY(.7px); }
  99.9% { opacity: 0; transform: translateY(.7px); }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-drizzle .la-cloud-drizzle__top-l, .la-cloud-drizzle .la-cloud-drizzle__bottom-l, .la-cloud-drizzle .la-cloud-drizzle__fx-new-l, .la-cloud-drizzle .la-cloud-drizzle__top-m, .la-cloud-drizzle .la-cloud-drizzle__bottom-m, .la-cloud-drizzle .la-cloud-drizzle__fx-new-m, .la-cloud-drizzle .la-cloud-drizzle__top-r, .la-cloud-drizzle .la-cloud-drizzle__bottom-r, .la-cloud-drizzle .la-cloud-drizzle__fx-new-r { animation: none !important; } }
`

export function CloudDrizzleIcon({ size = 24, animate, className, ...props }: CloudDrizzleIconProps) {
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
      className={`la-cloud-drizzle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path className="la-cloud-drizzle__bottom-l" d="M8 19v1" />
      <path className="la-cloud-drizzle__top-l" d="M8 14v1" />
      <path className="la-cloud-drizzle__bottom-r" d="M16 19v1" />
      <path className="la-cloud-drizzle__top-r" d="M16 14v1" />
      <path className="la-cloud-drizzle__bottom-m" d="M12 21v1" />
      <path className="la-cloud-drizzle__top-m" d="M12 16v1" />
      {/* the next drop of each column: falls out of the cloud into the top drop's place */}
      <path className="la-cloud-drizzle__fx-new-l" d="M8 9v1" />
      <path className="la-cloud-drizzle__fx-new-m" d="M12 11v1" />
      <path className="la-cloud-drizzle__fx-new-r" d="M16 9v1" />
    </svg>
  )
}

export default CloudDrizzleIcon
