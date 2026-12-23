import { useId, type SVGProps } from 'react'

export interface GlobeBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blocked: the ban sign is turned a quarter, like a valve, and the globe runs free, leaning over and spinning; the sign's
// bar is wrenched back across and the globe is stopped dead, back upright, with a clunk.
const css = `
.la-globe-ban .la-globe-ban__fx-globe, .la-globe-ban .la-globe-ban__fx-line, .la-globe-ban .la-globe-ban__fx-meridian-1, .la-globe-ban .la-globe-ban__fx-meridian-2, .la-globe-ban .la-globe-ban__fx-meridian-3 { opacity: 0; }
.la-globe-ban .la-globe-ban__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-ban:hover .la-globe-ban__art, .la-globe-ban.la-on .la-globe-ban__art { animation: la-globe-ban-art 1.15s steps(1, end) both; }
.la-globe-ban:hover .la-globe-ban__fx-globe, .la-globe-ban.la-on .la-globe-ban__fx-globe { animation: la-globe-ban-fx-globe 1.15s steps(1, end) both; }
.la-globe-ban:hover .la-globe-ban__fx-line, .la-globe-ban.la-on .la-globe-ban__fx-line { animation: la-globe-ban-fx-globe 1.15s steps(1, end) both; }
.la-globe-ban:hover .la-globe-ban__axis, .la-globe-ban.la-on .la-globe-ban__axis { animation: la-globe-ban-tilt 1.15s both; }
.la-globe-ban:hover .la-globe-ban__fx-meridian-1, .la-globe-ban.la-on .la-globe-ban__fx-meridian-1 { animation: la-globe-ban-meridian-1 1.15s linear both; }
.la-globe-ban:hover .la-globe-ban__fx-meridian-2, .la-globe-ban.la-on .la-globe-ban__fx-meridian-2 { animation: la-globe-ban-meridian-2 1.15s linear both; }
.la-globe-ban:hover .la-globe-ban__fx-meridian-3, .la-globe-ban.la-on .la-globe-ban__fx-meridian-3 { animation: la-globe-ban-meridian-3 1.15s linear both; }
.la-globe-ban:hover .la-globe-ban__body, .la-globe-ban.la-on .la-globe-ban__body { animation: la-globe-ban-jolt 1.15s both; }
.la-globe-ban .la-globe-ban__ban { transform-box: view-box; transform-origin: 18px 6px; }
.la-globe-ban:hover .la-globe-ban__ban, .la-globe-ban.la-on .la-globe-ban__ban { animation: la-globe-ban-ban 1.15s both; }
@keyframes la-globe-ban-art {
  0% { opacity: 1; }
  6% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@keyframes la-globe-ban-fx-globe {
  0% { opacity: 0; }
  6% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@keyframes la-globe-ban-tilt {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 70% { transform: rotate(13deg); animation-timing-function: linear; }
  73%, 100% { transform: none; }
}
@keyframes la-globe-ban-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  7.39% { opacity: 1; rx: 3.85px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  12.17% { opacity: 1; rx: 2.64px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  16.09% { opacity: 1; rx: 1.77px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  21.3% { opacity: 1; rx: 1.79px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  27.83% { opacity: 1; rx: 2.76px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  34.78% { opacity: 1; rx: 4.75px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  41.74% { opacity: 1; rx: 7.32px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  41.79% { opacity: 0; rx: 7.32px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  54.3% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.13% { opacity: 1; rx: 4.46px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.74% { opacity: 1; rx: 2.61px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  62.12% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  62.17% { opacity: 1; rx: 2.3px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.6% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.65% { opacity: 1; rx: 0.21px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  70.43% { opacity: 1; rx: 3.22px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
}
@keyframes la-globe-ban-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  7.39% { opacity: 1; rx: 4.15px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  15.65% { opacity: 1; rx: 5.97px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  21.3% { opacity: 1; rx: 6px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  27.83% { opacity: 1; rx: 5.17px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  33.91% { opacity: 1; rx: 3.53px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  36.52% { opacity: 1; rx: 2.53px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  36.91% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  36.96% { opacity: 1; rx: 2.35px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  42.12% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  42.17% { opacity: 1; rx: 0.22px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  54.4% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  65.17% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-ban-meridian-3 {
  41.69% { opacity: 0; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.52% { opacity: 1; rx: 5.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 2.48px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 2.19px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  53.91% { opacity: 1; rx: 0.32px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  54.3% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  61.74% { opacity: 1; rx: 5.3px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  65.22% { opacity: 1; rx: 7.27px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
  65.27% { opacity: 0; rx: 7.27px; stroke-dasharray: 0.22 0.78; stroke-dashoffset: -0.03; }
}
@keyframes la-globe-ban-jolt {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-globe-ban-ban {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 60% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-ban .la-globe-ban__art, .la-globe-ban .la-globe-ban__fx-globe, .la-globe-ban .la-globe-ban__fx-line, .la-globe-ban .la-globe-ban__axis, .la-globe-ban .la-globe-ban__fx-meridian-1, .la-globe-ban .la-globe-ban__fx-meridian-2, .la-globe-ban .la-globe-ban__fx-meridian-3, .la-globe-ban .la-globe-ban__body, .la-globe-ban .la-globe-ban__ban { animation: none !important; } }
`

export function GlobeBanIcon({ size = 24, animate, className, ...props }: GlobeBanIconProps) {
  const id = `la-globe-ban-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="18" cy="6" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-ban__body">
        <g className="la-globe-ban__art">
          <path d="M12 22a14.48 14.48 0 0 1-4.008-10C7.993 9.136 9 5.258 11 2.05A10 10 0 0 0 12 22" />
          <path d="M15.86 14a14.5 14.5 0 0 1-3.859 8 10 10 0 0 0 9.949-9" />
        </g>
        <path className="la-globe-ban__axis" d="M2 12h10.5" />
        <g className="la-globe-ban__fx-globe">
          <path className="la-globe-ban__fx-line" d="M11 2.05A10 10 0 0 0 12 22a10 10 0 0 0 9.949-9" />
          <g mask={`url(#${id})`}>
            <g className="la-globe-ban__axis">
              <ellipse className="la-globe-ban__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <ellipse className="la-globe-ban__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <ellipse className="la-globe-ban__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            </g>
          </g>
        </g>
      </g>
      <g className="la-globe-ban__ban">
        <path d="m15.172 3.172 5.656 5.656" />
        <circle cx="18" cy="6" r="4" />
      </g>
    </svg>
  )
}

export default GlobeBanIcon
