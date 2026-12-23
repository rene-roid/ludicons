import { useId, type SVGProps } from 'react'

export interface GlobeLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked in place: the shackle swings open and the globe, let go, leans over and spins freely; the shackle snaps shut and
// the globe is stopped dead, back upright, with a clunk (shared with earth-lock).
const css = `
.la-globe-lock .la-globe-lock__fx-globe, .la-globe-lock .la-globe-lock__fx-line, .la-globe-lock .la-globe-lock__fx-meridian-1, .la-globe-lock .la-globe-lock__fx-meridian-2, .la-globe-lock .la-globe-lock__fx-meridian-3 { opacity: 0; }
.la-globe-lock .la-globe-lock__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-lock:hover .la-globe-lock__art, .la-globe-lock.la-on .la-globe-lock__art { animation: la-globe-lock-art 1.15s steps(1, end) both; }
.la-globe-lock:hover .la-globe-lock__fx-globe, .la-globe-lock.la-on .la-globe-lock__fx-globe { animation: la-globe-lock-fx-globe 1.15s steps(1, end) both; }
.la-globe-lock:hover .la-globe-lock__fx-line, .la-globe-lock.la-on .la-globe-lock__fx-line { animation: la-globe-lock-fx-globe 1.15s steps(1, end) both; }
.la-globe-lock:hover .la-globe-lock__axis, .la-globe-lock.la-on .la-globe-lock__axis { animation: la-globe-lock-tilt 1.15s both; }
.la-globe-lock:hover .la-globe-lock__fx-meridian-1, .la-globe-lock.la-on .la-globe-lock__fx-meridian-1 { animation: la-globe-lock-meridian-1 1.15s linear both; }
.la-globe-lock:hover .la-globe-lock__fx-meridian-2, .la-globe-lock.la-on .la-globe-lock__fx-meridian-2 { animation: la-globe-lock-meridian-2 1.15s linear both; }
.la-globe-lock:hover .la-globe-lock__fx-meridian-3, .la-globe-lock.la-on .la-globe-lock__fx-meridian-3 { animation: la-globe-lock-meridian-3 1.15s linear both; }
.la-globe-lock:hover .la-globe-lock__body, .la-globe-lock.la-on .la-globe-lock__body { animation: la-globe-lock-jolt 1.15s both; }
.la-globe-lock:hover .la-globe-lock__lock, .la-globe-lock.la-on .la-globe-lock__lock { animation: la-globe-lock-lock 1.15s both; }
.la-globe-lock .la-globe-lock__shackle { transform-box: view-box; transform-origin: 20px 6px; }
.la-globe-lock:hover .la-globe-lock__shackle, .la-globe-lock.la-on .la-globe-lock__shackle { animation: la-globe-lock-shackle 1.15s both; }
@keyframes la-globe-lock-art {
  0% { opacity: 1; }
  6% { opacity: 0; }
  73%, 100% { opacity: 1; }
}
@keyframes la-globe-lock-fx-globe {
  0% { opacity: 0; }
  6% { opacity: 1; }
  73%, 100% { opacity: 0; }
}
@keyframes la-globe-lock-tilt {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 70% { transform: rotate(13deg); animation-timing-function: linear; }
  73%, 100% { transform: none; }
}
@keyframes la-globe-lock-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  7.39% { opacity: 1; rx: 3.85px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  12.17% { opacity: 1; rx: 2.64px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  16.09% { opacity: 1; rx: 1.77px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  21.3% { opacity: 1; rx: 1.79px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  27.83% { opacity: 1; rx: 2.76px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  34.78% { opacity: 1; rx: 4.75px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  41.74% { opacity: 1; rx: 7.32px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  41.79% { opacity: 0; rx: 7.32px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  54.3% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  59.13% { opacity: 1; rx: 4.46px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  61.74% { opacity: 1; rx: 2.61px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  62.12% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  62.17% { opacity: 1; rx: 2.3px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.6% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  65.65% { opacity: 1; rx: 0.21px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  70.43% { opacity: 1; rx: 3.22px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
}
@keyframes la-globe-lock-meridian-2 {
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
  42.17% { opacity: 1; rx: 0.22px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  54.35% { opacity: 1; rx: 7.33px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  54.4% { opacity: 0; rx: 7.33px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  65.17% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  72.17% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-lock-meridian-3 {
  41.69% { opacity: 0; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  41.74% { opacity: 1; rx: 7.34px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  46.52% { opacity: 1; rx: 5.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 2.48px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 2.42px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 2.19px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  53.91% { opacity: 1; rx: 0.32px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  54.3% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.25 0.75; stroke-dashoffset: -0.25; }
  54.35% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  61.74% { opacity: 1; rx: 5.3px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  65.22% { opacity: 1; rx: 7.27px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
  65.27% { opacity: 0; rx: 7.27px; stroke-dasharray: 0.205 0.795; stroke-dashoffset: -0.045; }
}
@keyframes la-globe-lock-jolt {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translate(-1px, 1px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-globe-lock-lock {
  0%, 71% { transform: none; animation-timing-function: steps(1, end); }
  72% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-globe-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 63% { transform: rotate(36deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-lock .la-globe-lock__art, .la-globe-lock .la-globe-lock__fx-globe, .la-globe-lock .la-globe-lock__fx-line, .la-globe-lock .la-globe-lock__axis, .la-globe-lock .la-globe-lock__fx-meridian-1, .la-globe-lock .la-globe-lock__fx-meridian-2, .la-globe-lock .la-globe-lock__fx-meridian-3, .la-globe-lock .la-globe-lock__body, .la-globe-lock .la-globe-lock__lock, .la-globe-lock .la-globe-lock__shackle { animation: none !important; } }
`

export function GlobeLockIcon({ size = 24, animate, className, ...props }: GlobeLockIconProps) {
  const id = `la-globe-lock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-globe-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect x="12.6" y="-1" width="13" height="14" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-globe-lock__body">
        <g className="la-globe-lock__art">
          <path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13" />
        </g>
        <path className="la-globe-lock__axis" d="M2 12h8.5" />
        <g className="la-globe-lock__fx-globe">
          <path className="la-globe-lock__fx-line" d="M12 2a10 10 0 1 0 9.542 13" />
          <g mask={`url(#${id})`}>
            <g className="la-globe-lock__axis">
              <ellipse className="la-globe-lock__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <ellipse className="la-globe-lock__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
              <ellipse className="la-globe-lock__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            </g>
          </g>
        </g>
      </g>
      <g className="la-globe-lock__lock">
        <path className="la-globe-lock__shackle" d="M20 6V4a2 2 0 1 0-4 0v2" />
        <rect width="8" height="5" x="14" y="6" rx="1" />
      </g>
    </svg>
  )
}

export default GlobeLockIcon
